// Pure logic for the live status panel, free of Cloudflare-only imports so it runs under `node --test`.
// A cron trigger calls checkOnce() every few minutes; the result is appended to a rolling list kept
// in KV, and /api/status returns summarize() of that list.

export const MAX_SAMPLES = 288; // 24 hours at one check every 5 minutes
export const KV_KEY = 'status:samples';

/** One check of the target URL. `fetchImpl` and `now` are injectable for tests. */
export async function checkOnce({ url, fetchImpl = fetch, now = () => Date.now(), timeoutMs = 10000 }) {
  const started = now();
  try {
    const res = await fetchImpl(url, {
      method: 'GET',
      headers: { 'user-agent': 'jeremycook.dev status check', 'cache-control': 'no-cache' },
      redirect: 'manual',
      signal: AbortSignal.timeout(timeoutMs),
    });
    const ms = Math.max(0, Math.round(now() - started));
    return { t: started, ok: res.status >= 200 && res.status < 400, code: res.status, ms };
  } catch {
    return { t: started, ok: false, code: 0, ms: Math.max(0, Math.round(now() - started)) };
  }
}

/** Append a sample, drop malformed entries and keep only the newest `max`. */
export function appendSample(samples, sample, max = MAX_SAMPLES) {
  const list = Array.isArray(samples) ? samples.filter(isSample) : [];
  if (isSample(sample)) list.push(sample);
  list.sort((a, b) => a.t - b.t);
  return list.slice(-max);
}

function isSample(s) {
  return s && Number.isFinite(s.t) && typeof s.ok === 'boolean' && Number.isFinite(s.ms) && s.ms >= 0;
}

/** Nearest-rank percentile of a list of numbers. */
export function percentile(values, p) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const rank = Math.ceil((p / 100) * sorted.length);
  return sorted[Math.min(sorted.length, Math.max(1, rank)) - 1];
}

/**
 * Summary for the panel. `state` is 'up' when the last check passed, 'degraded' when it passed but
 * was slow or any check in the last hour failed, 'down' when the last check failed, and 'unknown'
 * with no data yet.
 */
export function summarize(samples, { now = Date.now(), slowMs = 1500, recent = 40 } = {}) {
  const list = Array.isArray(samples) ? samples.filter(isSample) : [];
  if (!list.length) return { state: 'unknown', count: 0, uptime: null, p50: null, p95: null, last: null, recent: [] };
  const okTimes = list.filter((s) => s.ok).map((s) => s.ms);
  const last = list[list.length - 1];
  const hourAgo = now - 60 * 60 * 1000;
  const failedLastHour = list.some((s) => s.t >= hourAgo && !s.ok);
  let state = 'up';
  if (!last.ok) state = 'down';
  else if (last.ms > slowMs || failedLastHour) state = 'degraded';
  return {
    state,
    count: list.length,
    uptime: Math.round((okTimes.length / list.length) * 10000) / 100,
    p50: percentile(okTimes, 50),
    p95: percentile(okTimes, 95),
    last: { t: last.t, ok: last.ok, ms: last.ms, code: last.code },
    since: list[0].t,
    recent: list.slice(-recent).map((s) => ({ t: s.t, ok: s.ok, ms: s.ms })),
  };
}
