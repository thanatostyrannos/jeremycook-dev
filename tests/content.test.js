import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { nodes, links, layers } from '../src/data/lab.js';
import { sections } from '../src/data/site.js';
import { projects, projectGroups } from '../src/data/projects.js';

const root = new URL('..', import.meta.url).pathname;

// One project must never be named anywhere in this repository. The word is assembled here so that
// this test file does not contain it either.
const BANNED = new RegExp(['a', 'r', 'i', 's', 'e'].join(''), 'i');

async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '.astro', '.wrangler'].includes(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(js|mjs|cjs|ts|astro|md|json|jsonc|css|html|txt|xml|yml|yaml|svg|webmanifest)$/.test(e.name) || e.name === '_headers') yield p;
  }
}

test('the excluded project is not named in any source, content, doc or built page', async () => {
  const hits = [];
  for await (const f of files(root)) {
    if (f.endsWith('package-lock.json')) continue;
    if (BANNED.test(await readFile(f, 'utf8'))) hits.push(f.replace(root, ''));
  }
  assert.deepEqual(hits, []);
});

test('network map links point at real nodes and nodes stay inside the map', () => {
  const ids = new Set(nodes.map((n) => n.id));
  assert.equal(ids.size, nodes.length, 'duplicate node id');
  for (const [a, b] of links) assert.ok(ids.has(a) && ids.has(b), `${a}-${b}`);
  for (const n of nodes) {
    assert.ok(n.x >= 0 && n.x <= 100 && n.y >= 0 && n.y <= 100, n.id);
    assert.ok(n.body && n.tags.length, `${n.id} needs copy`);
  }
});

test('layers run 7 to 1 and layers 3 to 7 have write-ups', () => {
  assert.deepEqual(layers.map((l) => l.n), [7, 6, 5, 4, 3, 2, 1]);
  for (const l of layers.filter((x) => x.n >= 3)) assert.ok(l.focus && l.points.length, `L${l.n}`);
});

test('every project has a known group and exactly one is the Now card', () => {
  const known = new Set(['now', 'lab', ...projectGroups.map((g) => g.id)]);
  for (const p of projects) assert.ok(known.has(p.group), `${p.slug} group ${p.group}`);
  assert.equal(projects.filter((p) => p.group === 'now').length, 1);
  assert.equal(new Set(sections.map((s) => s.id)).size, sections.length);
});

test('main serves the apex and www, dev serves dev.jeremycook.dev', async () => {
  const raw = await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  const cfg = JSON.parse(raw.replace(/^\s*\/\/.*$/gm, ''));
  const prod = cfg.routes.map((r) => r.pattern).sort();
  assert.deepEqual(prod, ['jeremycook.dev', 'www.jeremycook.dev']);
  assert.deepEqual(cfg.env.dev.routes.map((r) => r.pattern), ['dev.jeremycook.dev']);
  assert.equal(cfg.env.dev.vars.STATUS_TARGET, 'https://dev.jeremycook.dev/');
  for (const c of [cfg, cfg.env.dev]) assert.ok(c.kv_namespaces[0].id.startsWith('REPLACE_WITH_'), 'KV ids stay out of git');
});
