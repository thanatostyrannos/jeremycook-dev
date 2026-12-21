# ADR-002: Dark two-column redesign and a live status panel

Status: accepted, 2026-12-21

## Context
The first version (ADR-001) was a conventional multi-page portfolio. Jeremy asked for a darker
site that puts his own engineering front and center: Moreck Chronicles (his primary software
project, with a backend on Cloudflare Workers), his hybrid-cloud test network, networking from
layer 3 up, observability and his side projects. One project is excluded from the site entirely.

## Decision
- **Layout**: a two-column home page. Name, title, section links and contact links stay pinned on
  the left; content scrolls on the right. Below 1024px it collapses to one column. Subpages
  (about, projects, resume, contact) share the same shell.
- **Look**: dark only. Deep navy base, a faint dot grid, teal for healthy and amber for warnings,
  monospace labels, a large outlined word behind each section heading, a soft pointer glow.
  Motion is small and turned off under `prefers-reduced-motion`.
- **Sections are data-driven**: `src/data/lab.js` (network map nodes, links and layer write-ups),
  `src/data/projects.js` (`group` decides where a project shows), `src/data/site.js` (section list).
- **Placeholders are visible**: anything not yet supplied (screenshots, hardware models) renders as
  a dashed "TO ADD" chip, never as an invented value.
- **Live status panel**: the same Worker gets a cron trigger every 5 minutes that requests the home
  page and appends `{time, ok, status, ms}` to a rolling 24-hour list in Workers KV.
  `/api/status` returns uptime, p50/p95 and the edge location serving the request. The browser adds
  its own page-load time from Navigation Timing. With no API (local preview), the panel shows
  dashes, not sample numbers.
- **Guard test**: `tests/content.test.js` fails the build if the excluded project's name appears in
  any source, doc or built page.

- **3D mode removed** (Jeremy's call, 2026-12-21): the opt-in Three.js overlay from ADR-001, its
  toggle and the `three` dependency are gone.

## Consequences
- One KV namespace and one cron trigger are added to the Worker; both fit the free plan
  (288 KV writes a day).
- Page views still cost no Worker invocations; only `/api/*` and the cron run code.
