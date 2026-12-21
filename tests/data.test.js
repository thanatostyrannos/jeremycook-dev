import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projects, visibleProjects } from '../src/data/projects.js';
import { experience } from '../src/data/experience.js';
import { monthYear, range } from '../src/data/format.js';

test('project slugs are unique and statuses valid', () => {
  const slugs = new Set();
  for (const p of projects) {
    assert.ok(!slugs.has(p.slug), `duplicate slug ${p.slug}`);
    slugs.add(p.slug);
    assert.ok(['draft', 'public'].includes(p.status), `${p.slug} status`);
    assert.ok(p.summary && p.body.length > 0, `${p.slug} needs copy`);
  }
});

test('production build hides drafts', () => {
  const live = visibleProjects(false);
  assert.ok(live.every((p) => p.status === 'public'));
  assert.equal(visibleProjects(true).length, projects.length);
});

test('experience is newest first with valid, ordered dates', () => {
  for (const job of experience) {
    monthYear(job.start);
    if (job.end) assert.ok(job.end >= job.start, `${job.org} ends before it starts`);
  }
  for (let i = 1; i < experience.length; i++) assert.ok(experience[i - 1].start > experience[i].start);
  assert.equal(range('2020-05', null), 'May 2020 – Present');
});

test('no private details leak into public data', async () => {
  const { readFile } = await import('node:fs/promises');
  const text = (await Promise.all(['site.js', 'experience.js', 'projects.js'].map((f) => readFile(new URL(`../src/data/${f}`, import.meta.url), 'utf8')))).join('\n');
  for (const banned of [/\b\d{3}-\d{3}-\d{4}\b/, /GS-\d{2}/i, /gmail\.com/i, /disabilit/i, /\bsalary\b/i]) {
    assert.ok(!banned.test(text), `found ${banned}`);
  }
});
