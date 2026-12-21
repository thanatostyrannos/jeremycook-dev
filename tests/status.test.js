import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkOnce, appendSample, summarize, percentile, MAX_SAMPLES } from '../src/worker/status.js';
import { formatStatus, sparkPoints, ago } from '../src/scripts/status-view.js';

const HOUR = 3600_000;

test('checkOnce records status code and elapsed time', async () => {
  let t = 1000;
  const now = () => t;
  const ok = async () => { t += 120; return new Response('hi', { status: 200 }); };
  assert.deepEqual(await checkOnce({ url: 'https://x.test/', fetchImpl: ok, now }), { t: 1000, ok: true, code: 200, ms: 120 });
  const five = async () => { t += 50; return new Response('', { status: 503 }); };
  const r = await checkOnce({ url: 'https://x.test/', fetchImpl: five, now });
  assert.equal(r.ok, false);
  assert.equal(r.code, 503);
  const boom = async () => { t += 10; throw new Error('dns'); };
  const r2 = await checkOnce({ url: 'https://x.test/', fetchImpl: boom, now });
  assert.equal(r2.ok, false);
  assert.equal(r2.code, 0);
});

test('appendSample keeps a bounded, ordered list and drops junk', () => {
  let list = [];
  for (let i = 0; i < MAX_SAMPLES + 10; i++) list = appendSample(list, { t: i, ok: true, ms: 10 });
  assert.equal(list.length, MAX_SAMPLES);
  assert.equal(list[0].t, 10);
  assert.equal(appendSample([{ t: 'x' }, null, { t: 1, ok: true, ms: 5 }], { t: 0, ok: false, ms: 3 }).map((s) => s.t).join(), '0,1');
  assert.equal(appendSample('not a list', { t: 1, ok: true, ms: -4 }).length, 0);
});

test('percentile uses nearest rank', () => {
  assert.equal(percentile([], 50), null);
  assert.equal(percentile([5], 95), 5);
  assert.equal(percentile([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 50), 5);
  assert.equal(percentile([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 95), 10);
});

test('summarize reports state, uptime and latency', () => {
  const now = 10 * HOUR;
  assert.equal(summarize([], { now }).state, 'unknown');
  const healthy = Array.from({ length: 10 }, (_, i) => ({ t: now - (10 - i) * 300_000, ok: true, ms: 100 + i }));
  const s = summarize(healthy, { now });
  assert.equal(s.state, 'up');
  assert.equal(s.uptime, 100);
  assert.equal(s.p50, 104);
  assert.equal(s.count, 10);
  const oldFail = [{ t: now - 5 * HOUR, ok: false, ms: 0 }, ...healthy];
  assert.equal(summarize(oldFail, { now }).state, 'up');
  assert.equal(summarize(oldFail, { now }).uptime, 90.91);
  const recentFail = [...healthy.slice(0, 9), { t: now - 600_000, ok: false, ms: 0 }, { t: now - 1000, ok: true, ms: 90 }];
  assert.equal(summarize(recentFail, { now }).state, 'degraded');
  assert.equal(summarize([...healthy, { t: now, ok: true, ms: 4000 }], { now }).state, 'degraded');
  assert.equal(summarize([...healthy, { t: now, ok: false, ms: 0 }], { now }).state, 'down');
});

test('panel shows dashes, never numbers, when the API is not there', () => {
  const v = formatStatus(null, 0);
  assert.equal(v.state, 'pending');
  for (const k of ['uptime', 'p50', 'p95', 'edge', 'last']) assert.equal(v[k], '—');
});

test('panel formats live data', () => {
  const v = formatStatus({ state: 'up', uptime: 99.5, p50: 80, p95: 140, edge: 'IAD', last: { t: 0 }, count: 12 }, 120_000);
  assert.equal(v.stateText, 'All systems normal');
  assert.equal(v.uptime, '99.50%');
  assert.equal(v.edge, 'Cloudflare IAD');
  assert.equal(v.last, '2 min ago');
  assert.equal(formatStatus({ state: 'weird' }, 0).state, 'unknown');
  assert.equal(ago(5000), '5s ago');
});

test('sparkline draws ok checks and marks failures', () => {
  assert.equal(sparkPoints([], 200, 40).line, '');
  const p = sparkPoints([{ ms: 100, ok: true }, { ms: 0, ok: false }, { ms: 50, ok: true }], 200, 40);
  assert.equal(p.line.split(' ').length, 2);
  assert.equal(p.bad.length, 1);
});
