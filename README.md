# mateotirone.com

Mateo Tirone's personal site: free Claude skills, a weekly newsletter, and who's directing the AI.

- **Stack:** Astro (static) + one Cloudflare Pages Function (`functions/api/subscribe.ts`) that saves signups to D1 (`schema.sql`).
- **Run:** `npm install && npm run dev`. Build: `npm run build` (output in `dist/`).
- **Content:** skills, rules and site facts live in `src/data/site.ts`. Every fact there is sourced from the brand positioning doc; don't add numbers without a source.
- **Design:** colours from the site builder's `build_palette.py` (`docs/website-rebuild/tokens.css`), Familjen Grotesk + JetBrains Mono (OFL, self-hosted).
- **Plan and builder notes:** `docs/website-rebuild/`.

Built with the Sitefetch site-builder phase kit as a practice run. Note: the plan's "ship log" hero was replaced by a skill spec-sheet hero on 2026-12-02 (Mateo unsure about a public log).
