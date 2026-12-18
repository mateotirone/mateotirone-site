# app.mateotirone.com: the Sitefetch office

A dark 3D warehouse that maps the whole business, so you can see where everything is and how the process runs:

- **Lead finder** (find prospects, qualify gate) feeding the intake hopper.
- **Build line**: sites ride a conveyor through Discover, Research, Art direction, Design check (1c), Plan, Build,
  Polish, Your review and Publish preview.
- **Outreach and inbox** (write the email, send, replies and conversations), **Clients** (claim and pay, intake and
  photos, client approval, launch, reports and care) and the **Learning lab** (research library, weekly analytics,
  change log, learning models).
- The **agent team** corner, a **site board** to open and review every site, and two wall boards (funnel, money).

Tap any station, desk, department sign or row in the side panel. Every step expands into: what it does, what's
moving now, tools and connectors (how each is used, pricing, billed, budget), cost, metrics, blockers, skills, and
files and PRs. Lamp colours show status: orange running, white test mode, grey built but off, faded desks planned.

**Real vs Demo.** Real (the default) shows the true state from `public/data/process.json` (schema
`sitefetch.process/v1`: budget, funnel, connectors, departments, steps, sites, queue, team snapshot). Every number
there says where it came from; edit the file, or let the agents regenerate it, as the business changes. Real sites
(Goldfish Cleaning Services in `public/sites/goldfish/`, MEG Cleaning Co. in `public/sites/meg/`) open in the site
board. Demo runs sample builds on a timer and uses each step's `demo` numbers, to show the office at full speed.

Once deployed, the live builds feed adds real builds to the line and the agent team reads the live status feed;
until then the team corner shows the Dec 18 snapshot in Real mode and sample data in Demo.

- `public/index.html`: the whole page (Three.js from jsDelivr).
- `worker.js`: serves the page and proxies both feeds: `/api/builds` (issue labelled `builds-status`, schema
  `sitefetch.builds.status/v1`, written by every phase skill via sitefetch-crm `scripts/build-status.sh`) and `/api/status` (issue labelled `autopilot-status` in sitefetch-crm,
  schema `sitefetch.autopilot.status/v1`, see `agents/STATUS-FEED.md` there) with ETag caching. The token stays server-side.

## Deploy (Cloudflare, zone mateotirone.com)

1. `cd factory && npx wrangler secret put GITHUB_STATUS_TOKEN` (fine-grained token: only sitefetch-crm, Issues read-only),
   then `npx wrangler deploy` (needs a Cloudflare login or an API token with Workers Scripts:Edit
   and Zone DNS:Edit on mateotirone.com). The `custom_domain` route creates the `app` DNS record itself.
2. **Lock it before sharing the link.** In Cloudflare Zero Trust > Access > Applications, add a
   self-hosted app for `app.mateotirone.com` with one Allow policy: Mateo's email, one-time PIN or Google login.
   The page will show real client names once it's hooked to live builds, so it must never be public.

The personal site (Astro, repo root) does not build or ship this folder.

## Hooking it to real builds

The page already exposes `window.factory.ingest(event)`:

```js
factory.ingest({ id: 'job_123', name: 'Coral Way Plumbing', niche: 'Plumber', color: '#1F4FA3',
                 stage: 'build',            // discover | research | art | check | plan | build | polish | review | launch (shown at Publish preview)
                 status: 'started',         // started | done | waiting | rejected
                 note: '6 pages built, 31 tests passing' })
```

Plan: each phase skill appends one row to `build_stage_events` (company app plan, section 3.5a) when it starts,
finishes, is gated out or needs review. A small Worker route on this same app (`/api/events`, behind the same
Access policy) returns new rows since a cursor; the page polls it every few seconds and calls `ingest` for each,
switching off the sample timer. Approve / Send back then POST back to that route, which writes the review row the
build agents read.
