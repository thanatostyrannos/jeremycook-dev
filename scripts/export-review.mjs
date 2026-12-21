// Makes a copy of dist/ with relative links, so the review build can be opened from any
// folder or file host (absolute "/about/" links only work at the domain root).
// Usage: npm run build:review && node scripts/export-review.mjs <outDir>
import { cp, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { join, relative, dirname } from 'node:path';

const src = new URL('../dist/', import.meta.url).pathname;
const out = process.argv[2];
if (!out) throw new Error('Give an output folder');
await rm(out, { recursive: true, force: true });
await cp(src, out, { recursive: true });

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (p.endsWith('.html')) yield p;
  }
}

for await (const file of walk(out)) {
  const up = relative(dirname(file), out) || '.';
  let html = await readFile(file, 'utf8');
  html = html.replace(/(href|src)="\/(?!\/)([^"#?]*)([^"]*)"/g, (_, attr, path, rest) => {
    let target = path;
    if (target === '' || target.endsWith('/')) target += 'index.html';
    return `${attr}="${up}/${target}${rest}"`;
  });
  if (file === join(out, 'index.html')) {
    html = html.replace(/(<title>[^<]*<\/title>)/, '$1<meta name="claude:search" content="Review preview of a dark personal portfolio website for an infrastructure and software engineer. A pinned left column with name and section links sits beside a scrolling column with a current-project card, a clickable hybrid-cloud network map, a network layer diagram, a live uptime panel, a side projects grid and work history. Deep navy with teal and amber accents, similar to a developer portfolio or online resume.">');
  }
  await writeFile(file, html);
}
console.log(`review copy in ${out}`);
