# Builder practice run: mateotirone.com

Started 2026-11-30. Purpose: run the website phase kit (rapidlaunch-crm `site-builder/phases/`, currently only on branch `claude/project-thread-347h0t`, not main) end to end on Mateo's personal domain and log what the builder handles well and badly.

## Phase 0 findings (from the name alone)
- Domain is on Mateo's Cloudflare account (zone active). No website at the root: the only records are `cc.mateotirone.com` (proxied placeholder AAAA 100::) plus a locked-down no-mail setup (SPF -all, DMARC reject, empty DKIM). So there is nothing live to audit.
- Web search for "Mateo Tirone" returns no pages about him (only unrelated people with similar names). No public footprint to mine.

## Builder process notes (what worked / what didn't)
1. **Gap: Phase 0 assumes a local business.** Every step (Google Places match, reviews, competitors, license lookup) presumes a storefront or service business. A personal site / founder brand has none of that, so Phase 0 returns almost nothing. The kit needs a "person / personal brand" branch: inputs come from an owner interview (what the site is for, audience, projects, links, photos) instead of scraping.
2. **Gap: the kit is not on `main`.** `site-builder/phases/` only exists on a feature branch, so a fresh run from main can't find it.
3. **Gap: cloud sandbox can't load arbitrary live sites.** The egress proxy blocked mateotirone.com; the "screenshot runner that can load live sites" in the README checklist is a real prerequisite. The Cloudflare API was the fastest way to see what's actually deployed.
4. **Worked:** checking DNS through the Cloudflare connector answered "what's live" definitively in one call.
5. **Worked, but by luck:** the real brief was in an existing doc (Mateo's brand positioning plan, claude.ai artifact Xfq8zPs7ZUHZFKDrjb6TDE). Phase 0 has no step for "check what the owner has already written about themselves". Add one: search the project's docs/artifacts/memory for the name before scraping.
6. **Worked:** the built-in browser on Mateo's desktop loaded the moodboard references the cloud proxy can't, so 1b's "open each one live" rule was doable.
7. **Worked:** `build_palette.py` with `--avoid` made the no-brand colour choice defensible in one run (lime #C8F031 vs Angus/Sitefetch orange and Levels blue). Gap: the script's dark theme tints every surface with the brand hue (a greenish black), which reads "hacker terminal"; the light theme was better here. Worth a `--neutral-surfaces` option.
8. **Gap: kit assumes Next.js** (Phase 2 technical plan names App Router), while the Sitefetch website was actually built in Astro. Phase 2 should say "match the house stack (Astro for marketing sites)".
9. **Gap: personal brands have no reviews,** so "what customers always say" (the root of the signature idea) is empty. Substitute: the owner's own stated positioning and the work itself. The signature ("the ship log") came from that.

## Status
- 2026-11-30: plan drafted (Phases 0, 1, 1b, 2 condensed into one doc: https://claude.ai/artifact/YY694LXWgLSEqRDnoDEmw1). Draft files in `mateotirone-com-assets/`. Waiting on Mateo.

## Open questions for Mateo
- What the site is for and who it's for.
- Where the code lives (new private repo?) and hosting (Cloudflare Pages/Workers on the existing zone).
