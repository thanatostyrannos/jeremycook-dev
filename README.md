# jeremycook.dev

Personal site: Astro static build served by a Cloudflare Worker with static assets.
Dark two-column design with a live status panel.
See `docs/adr/ADR-001-stack.md` and `docs/adr/ADR-002-dark-redesign.md` for why it is built this way.

## Run it locally
```bash
npm install
npm run dev            # http://localhost:4321, shows draft projects
npm run preview        # production build served by the real Worker at http://localhost:8787
npm test               # unit tests (contact form, data checks)
```

## Edit content
| What | Where |
| --- | --- |
| Name, headline, links, location, Turnstile key | `src/data/site.js` |
| Work history, skills, certifications | `src/data/experience.js` |
| Projects (set `status: 'public'` to publish one; `group` places it) | `src/data/projects.js` |
| Home page sections, observability intro, footer time zone | `src/data/site.js` |
| Test network map and the layer 3 to 7 write-ups | `src/data/lab.js` |
| Resume .docx | generated from the files above on every build |

## Branches and sites
| Branch | Site | Worker | Command |
| --- | --- | --- | --- |
| `main` | jeremycook.dev and www.jeremycook.dev | `jeremycook-dev` | `npm run deploy` |
| `dev` | dev.jeremycook.dev (test site, not indexed, marked "Test site") | `jeremycook-dev-dev` | `npm run deploy:dev` |

Work on `dev`, check it on dev.jeremycook.dev, then merge to `main`.

## Deploy to Cloudflare (first time)
Nothing here changes the domain's email (MX) records.

1. `npx wrangler login` (or check with `npx wrangler whoami`).
2. Status panel storage, one namespace per site:
   `npx wrangler kv namespace create STATUS_KV` and
   `npx wrangler kv namespace create STATUS_KV --env dev`.
   Paste the ids over `REPLACE_WITH_STATUS_KV_ID` and `REPLACE_WITH_STATUS_KV_DEV_ID` in
   `wrangler.jsonc`, then keep them out of git with
   `git update-index --skip-worktree wrangler.jsonc`.
3. DNS: the custom domains create records for `jeremycook.dev`, `www` and `dev`. If one of
   those names already has an A, AAAA or CNAME record, remove that one record first.
4. Contact form (optional, the site works without it):
   - Cloudflare dashboard > jeremycook.dev > Email > Email Routing: add and verify the
     address that should receive form messages as a destination address.
   - Put that address in `wrangler.jsonc` under `vars.CONTACT_TO` (and `env.dev.vars`).
   - Turnstile > Add widget for `jeremycook.dev` (Managed). Put the **site key** in
     `src/data/site.js` (`turnstileSiteKey`), then run
     `npx wrangler secret put TURNSTILE_SECRET_KEY` (and again with `--env dev`).
5. Optional: Web Analytics > add site > copy the token into `webAnalyticsToken`.
6. `npm run deploy:dev` for the test site, `npm run deploy` for production. Each runs the
   tests and builds first.
7. Check: `curl -s https://jeremycook.dev/api/status` (or `dev.`) returns JSON; after 5 to
   10 minutes `count` is above 0. `npx wrangler tail` shows the cron runs.

## CI/CD on GitHub
| Workflow | When | What it does |
| --- | --- | --- |
| `ci.yml` | every pull request and push to `main` or `dev` | `npm ci`, `npm audit` (fails on high), registry signature check, tests, production build, blocks any draft project from shipping |
| `security.yml` | pull requests, pushes, Mondays | Gitleaks secret scan of the full history; CodeQL (JavaScript and the workflows themselves) and dependency review when the repo is public |
| `scorecard.yml` | pushes to `main` | OpenSSF Scorecard supply-chain checks when the repo is public |
| `deploy.yml` | every push to `main` or `dev` (skips itself until the Cloudflare secrets are set) | reruns CI, fills in the KV ids from secrets, builds, then deploys `main` to production and `dev` to dev.jeremycook.dev |
| `dependabot.yml` | weekly | update PRs for npm packages and GitHub Actions |

GitHub's free CodeQL, secret scanning, push protection and dependency review cover
**public** repositories. While the repo is private, Gitleaks, `npm audit` and Dependabot
alerts still run; the public-only jobs switch on by themselves once it is public.

Repo settings to turn on (Settings > Code security): Dependabot alerts and security
updates, secret scanning and push protection, private vulnerability reporting. Once
public, add a branch ruleset on `main`: require a pull request and the CI, Gitleaks and
CodeQL checks.

Deploy secrets (Settings > Secrets and variables > Actions):
- `CLOUDFLARE_API_TOKEN`: Cloudflare dashboard > My Profile > API Tokens > "Edit Cloudflare
  Workers" template, limited to your account and the jeremycook.dev zone.
- `CLOUDFLARE_ACCOUNT_ID`
- `STATUS_KV_ID` and `STATUS_KV_DEV_ID`: the two KV namespace ids from step 2 above.

Once they are set, pushing to `dev` updates the test site and pushing to `main` updates
production.

### Or deploy from your Argo Workflows
`deploy/argo/workflowtemplate.yaml` runs the same tests, audit, build and deploy in a
non-root pod. Setup and run commands are at the top of that file.

## Layout
```
src/data/        content (single source of truth)
src/pages/       home, about, projects, resume, contact, 404
src/components/  sidebar, footer, Now card, network map, layer stack, status panel, project grid
src/scripts/     site.js (section highlight, map, status panel, clock), status-view.js
src/worker/      Worker: /api/contact (Turnstile, rate limit, send_email), /api/status + cron check
scripts/         build-resume.mjs (.docx), build-og.mjs (social card), export-review.mjs
public/_headers  security and cache headers
.github/         CI, security scanning, deploy, Dependabot
deploy/argo/     optional Argo Workflows deploy
tests/           node:test unit tests
```
