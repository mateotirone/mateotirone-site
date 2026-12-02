# mateotirone.com: site plan (practice run of the site builder)

**Status: DRAFT, waiting on Mateo's OK.** Built with the website phase kit (Phase 0 → 1 → 1b → 2), starting from just the domain. Inputs: what's on the domain today (via Cloudflare), a web search for the name, and your [brand positioning doc](https://claude.ai/artifact/Xfq8zPs7ZUHZFKDrjb6TDE) plus [the personal brands research](https://claude.ai/artifact/EKHN3Gjsfc4rimwibNNypG).

## What I found (Phase 0)

- **Nothing is live.** mateotirone.com is an active zone on your Cloudflare account, but the root has no records. The only things set up are `cc.mateotirone.com` and a "this domain sends no mail" lockdown (SPF -all, DMARC reject). So there's no current site to audit and no redirects to plan.
- **No public footprint yet.** Searching "Mateo Tirone" returns only other people with similar names. That's actually useful for SEO: the name is nearly uncontested, so ranking #1 for it is easy once the site exists.
- **The real brief comes from your positioning doc:** a personal brand for an operator who directs AI to ship real products and gives away the Claude skills behind them. Nothing is for sale. The site's job is to turn followers into an email list. Sitefetch stays separate.
- **Photos:** none of you yet. That puts this on imagery route C (type and graphic-led) until we have a few real photos (shot list below).
- **Brand:** no existing personal brand, so colours were chosen by the kit's rules, not by taste (see Design system).

## Goals

1. **Capture emails** (your north star): every page leads to "get the free skill" with an email signup that unlocks the download.
2. **Prove the work:** show real, recent things shipped, with receipts, so the "operator, not coder" claim is believable in five seconds.
3. **Own the name** in search: rank #1 for "Mateo Tirone" and start ranking for the skill names ("Claude skill for Mac storage cleanup" and so on).

## Moodboard (Phase 1b)

| Reference | What we borrow | Where it shows up |
|---|---|---|
| angussewell.com | One promise headline plus an email box above the fold, with the subscriber count right under it | Home hero and the closing band |
| marclou.com | The homepage *is* the proof: live numbers and a grid of products instead of an "about me" story | The ship log and the skill grid |
| levels.io | Plain-spoken first-person intro, short enough to read in one breath | About strip on the home page |
| teenage.engineering (out of industry) | Product-manual labelling: model numbers, small spec tables, thin rules, mono captions | Every skill shown as a "unit" with a spec sheet |

**How we'll look different from all of them:** Angus and Levels lead with a big face photo, Marc Lou with a revenue chart. We lead with *work being shipped right now*, which none of them do, and we skip orange (that's Angus, and it's Sitefetch's colour).

## Signature idea: "The ship log"

**Rooted in:** the truest thing about your brand is that you document finished work instead of inventing content. So the site's hero is a live log of what your AI team shipped, like a departures board. Each row is a real item (time, project, what shipped) and gets struck through with a lime highlighter as it lands, the way you'd tick off a to-do list.

- **Hero:** the headline ("I don't write code. I direct AI to ship real products.") on the left, the ship log running on the right, today's count at poster size ("14 things shipped this week").
- **Echo 1, skill library:** each free skill is a spec-sheet "unit" (SK-01, SK-02...) with what it does, the real job it came from, time saved, and a "get it" button.
- **Echo 2, newsletter band:** "Last week: 31 items shipped, 1 new skill." with the same highlighter strike.
- **Echo 3, 404:** "This page was never shipped." styled as a struck-out log row.
- **Phone:** the log stacks under the headline and shows 5 rows. **Reduced motion / no JS:** the log is a plain static list with the strikes already drawn.
- **Where the log data comes from:** a small JSON file you approve (pulled from Command Center's done items, with anything private filtered out). Nothing about clients or private repos goes public without your OK. v1 ships with a hand-picked set; automating the feed is a later step.

**Candidates not chosen:** (1) an "org chart of one", you plus your AI agents as a team diagram. It's distinctive, but it explains how you work rather than proving it. (2) The skill library as the hero. Strong, but with only one packaged skill so far it would look thin on day one.

## Imagery plan

**Route C now, route A later.** The hero is type and the ship log, not a photo. Screenshots of real builds (Command Center, the skills running) are the main imagery, framed as "receipts" with mono captions. You're face-on-camera on social, so one good portrait should go in the about strip as soon as we have it.

**Shot list (phone is fine):**
1. Portrait at your desk, chest up, window light from the side, looking at the camera.
2. Same spot, looking at your screen with Command Center open (screen readable).
3. Hands on the keyboard, screen out of focus behind.
4. Wide shot of your workspace, lights on, tidy.
5. Penny on the desk or at your feet (optional, she's a great recurring character).
6. Vertical selfie-style frame, the way you'd open a Reel (for the newsletter header).

Rules: no AI-generated photos of you, ever. Screenshots get private data blurred before they go up.

## Site map (v1)

| Page | URL | Purpose |
|---|---|---|
| Home | / | Promise, ship log, latest skills, newsletter signup |
| Skills | /skills | The full free library |
| Skill page | /skills/[slug] | What it does, the build story, demo clip, email-to-download |
| Log | /log | The full ship log, filterable by project |
| About | /about | Who you are, the operator story, where to follow |
| Newsletter | /newsletter | What you get weekly, past issues later |

**Keyword map (short):** Home targets "Mateo Tirone" (Person schema). Each skill page targets "<what it does> Claude skill" (SoftwareApplication schema). /log targets "building with AI agents" (Blog schema later).

## Home page layout (top to bottom)

1. **Hero (signature):** promise headline flush left at 8–10vw (deliberate break #1), ship log on the right, email box under the headline with "Get the free skills" and a one-line explainer of what you get.
2. **This week in numbers:** one huge number with three small ones beside it (break #2, a scale jump). Every number comes from the log data, never typed by hand.
3. **Skill library:** spec-sheet units in an uneven grid (the newest one twice the size).
4. **How I work:** three short "operator rules" from your playbook (e.g. "Every task needs a predecessor"), each linked to the post or skill that shows it.
5. **About strip:** first-person, five sentences, portrait when we have it.
6. **Closing band:** newsletter signup with the "last week" echo.

Banned defaults are off the table: no centred hero with two buttons, no three equal icon cards, no logo strip, no testimonial carousel, no gradient blobs.

## Design system

- **Colours (generated by the kit's palette script, all text pairs pass WCAG AA):** warm off-white paper `#F9FCF3`, ink `#14180B`, and one accent, **highlighter lime `#C8F031`**, used only for "done" (the strike, the active state, the signup button). Lime text uses the darker `#667D00` so it stays readable. Why lime: it's at least 30° in hue from Angus's orange, Levels' blue and Sitefetch's orange, and it means "shipped".
- **Type (2 families, free and self-hosted):** Familjen Grotesk for headlines and body, JetBrains Mono for the log, labels and spec sheets.
- **Motion (our own presets, top tier since it's our own site):** log rows tick in with the highlighter strike drawing across; headline set line by line on load; numbers count up once when they scroll into view; spec cards lift slightly on hover; page crossfades between pages. All of it turns off with reduced motion, and the budget stays under the kit's limits (Lighthouse 95+).

## Technical plan

- **Code:** a new private repo, `mateotirone/mateotirone-site` (needs your OK to create; see question 1).
- **Stack:** Astro (static, near-zero JavaScript), the same stack as the Sitefetch website build, hosted on Cloudflare on the existing mateotirone.com zone.
- **Email signup:** a small Cloudflare Worker that saves signups to a Cloudflare D1 table you own and emails the download link. When you pick a newsletter tool (your 30-day plan task 6), we export the list into it. No third-party tracking.
- **Skill downloads:** the skill zip from claude-kit, behind the signup.
- **Analytics:** Cloudflare Web Analytics (no cookies), so the learning engine gets weekly numbers.
- **Going live:** I'll build on a preview URL first. Pointing mateotirone.com at it is a DNS change, so it waits for your yes.

## Build order

1. Repo, design tokens, fonts, layout shell
2. Ship log component (the signature) with static data
3. Home page
4. Skill library and the first skill page (Mac storage cleanup)
5. Signup Worker plus D1
6. About, Log and Newsletter pages, 404
7. Motion pass, then the side-by-side review against the moodboard (Phase 4b)
8. Launch report, and your go-ahead before DNS

## Questions for you

1. **OK to create a new private repo `mateotirone/mateotirone-site`** for the code? (Or name another home.)
2. **Is the ship log OK to show publicly?** I'd only use items you approve, with clients and private details removed.
3. **Which skills are ready to give away for v1?** Your plan says Mac cleanup first; I'll mark the others "coming soon".
4. **Your handles**, if you've claimed them (IG, TikTok, X, LinkedIn, YouTube), for the footer and Person schema.
