# app.mateotirone.com: Sitefetch build floor

A 3D factory floor where Sitefetch client sites ride a conveyor through the website build phases
(Discover, Research, Art direction, Plan, Build, Polish, your review, Launch). Robot agents work each
station, Penny wanders the floor, and sites waiting for review can be approved or sent back.

Right now it runs on sample builds and a timer. It's one static file (`public/index.html`, Three.js from jsDelivr).

## Deploy (Cloudflare, zone mateotirone.com)

1. `cd factory && npx wrangler deploy` (needs a Cloudflare login or an API token with Workers Scripts:Edit
   and Zone DNS:Edit on mateotirone.com). The `custom_domain` route creates the `app` DNS record itself.
2. **Lock it before sharing the link.** In Cloudflare Zero Trust > Access > Applications, add a
   self-hosted app for `app.mateotirone.com` with one Allow policy: Mateo's email, one-time PIN or Google login.
   The page will show real client names once it's hooked to live builds, so it must never be public.

The personal site (Astro, repo root) does not build or ship this folder.

## Hooking it to real builds

The page already exposes `window.factory.ingest(event)`:

```js
factory.ingest({ id: 'job_123', name: 'Coral Way Plumbing', niche: 'Plumber', color: '#1F4FA3',
                 stage: 'build',            // discover | research | art | plan | build | polish | review | launch
                 status: 'started',         // started | done | waiting | rejected
                 note: '6 pages built, 31 tests passing' })
```

Plan: each phase skill appends one row to `build_stage_events` (company app plan, section 3.5a) when it starts,
finishes, is gated out or needs review. A small Worker route on this same app (`/api/events`, behind the same
Access policy) returns new rows since a cursor; the page polls it every few seconds and calls `ingest` for each,
switching off the sample timer. Approve / Send back then POST back to that route, which writes the review row the
build agents read.
