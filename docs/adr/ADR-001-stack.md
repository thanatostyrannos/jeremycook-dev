# ADR-001: Static Astro site on a Cloudflare Worker with static assets

Status: accepted, 2026-12-10

## Context
jeremycook.dev is a personal portfolio for hiring: bio and full experience, projects,
resume, contact. The domain is on Cloudflare and already receives email
(jeremy@jeremycook.dev), so its MX records must stay untouched. An interactive 3D
mode is wanted as an opt-in overlay; the normal site is the default.

## Decision
- **Astro, static output.** Pages are plain HTML at build time: fast, accessible, indexable,
  no client framework. Content lives in `src/data/*.js`, the single source of truth.
- **Cloudflare Workers with static assets** (Cloudflare's current recommendation over Pages
  for new projects). `dist/` is served from the edge; the Worker in `src/worker/` runs only
  for `/api/*` (`run_worker_first`), so page views cost no Worker invocations.
- **Contact form** on Cloudflare-native pieces only: Turnstile (bot check), the Workers
  Rate Limiting binding (5 per minute per IP), and the Email Routing `send_email` binding.
  No third-party form service, no database, no stored messages.
- **Resume .docx generated at build** from the same data (`scripts/build-resume.mjs`),
  so the download never drifts from the site.
- **3D mode**: Three.js loaded by dynamic import only when a visitor clicks "3D mode"
  (about 140 KB gzipped). Built from primitives, no external models or textures.
  Respects `prefers-reduced-motion`; falls back to the normal site without WebGL.
- **Security headers** in `public/_headers`: strict CSP (no inline scripts), HSTS,
  nosniff, frame-ancestors none, restrictive Permissions-Policy.
- **Projects ship as drafts.** `status: 'draft'` entries appear only in `astro dev` and
  `npm run build:review`; production builds include only `status: 'public'`.

## Consequences
- Deploys are one command (`npm run deploy`) or GitLab CI with a Cloudflare API token.
- No server state to back up; the repo is the whole system.
- Adding a blog later is an Astro content collection, no architecture change.
