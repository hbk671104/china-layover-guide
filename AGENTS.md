# China Layover Guide — Shared Agent Instructions

This repository powers **https://chinalayoverguide.com/**, an independent English-language guide for foreign travelers transiting mainland China (240-hour visa-free transit, airline free transit hotels, airport layover hotels, eSIMs, foreign-card payments, and city trips).

## Start Here in Every New Chat

Before making plans or edits, read the relevant local state files so all specialized chats (SEO, Photos, Link Building, Monetization) share one source of truth:

1. **Always check first**: `docs/ops/status.md` (local-only master snapshot of site metrics, recent PRs, and current priorities).
2. **Product & voice context**: `.agents/product-marketing.md` and `docs/content-strategy.md`.
3. **Track-specific local trackers** (all gitignored under `docs/ops/`):
   - SEO / Content / GSC experiments → `docs/ops/seo-experiments.md` and `docs/ops/content-roadmap.md`
   - Monetization & Affiliates → `docs/ops/monetization.md`
   - Photos & Visual Assets → `docs/ops/photo-checklist.md`
   - Link building / Outreach / Reddit → `docs/ops/outreach-tracker.md`

After completing meaningful changes, update the matching `docs/ops/*.md` file and `docs/ops/status.md` so the next chat sees your latest progress.

## Tech Stack & Publishing Workflow

- **Framework**: Astro 7 + React islands + Tailwind CSS v4, static output (`dist/`), hosted on **Cloudflare Pages**.
- **Design tokens** (`src/styles/global.css`): warm paper `#faf7f2`, surface `#fffdf9`, ink `#191311`, muted `#5e544c`, line `#e7dfd4`, lacquer red accent `#b3251b`, tint `#f8e9e6`. Typography: Fraunces (display) + Geist (body).
- **Branches & deploy**:
  - Develop and commit on **`dev`** (never commit untracked `.claude/` or local `docs/ops/`).
  - Push `origin/dev`, open and merge a PR into **`main`** (`gh pr create` + `gh pr merge --merge`) to trigger Cloudflare Pages production deployment.
- **Required checks before pushing content changes**:
  1. Update `public/llms.txt` whenever adding a new guide URL.
  2. Run `python3 scripts/build-llms-full.py` to regenerate `public/llms-full.txt`.
  3. Run `npm test` (Vitest, includes `dates.test.ts` validating `updated` dates) and `npm run build`.
  4. Optionally run `python3 scripts/indexnow.py` after deploy to notify Bing / Copilot.

## Editorial, SEO & Image Standards

- **House style**: crisp, matter-of-fact, Beijing-local voice. **Never use em dashes (`—`)** in frontmatter or prose (use colons or periods instead); use straight apostrophes in YAML frontmatter (normalized by `src/content.config.ts`). Avoid generic AI phrasing ("ultimate", "game-changer", "it's not X, it's Y").
- **Accuracy**: verify immigration, airline, and payment claims against official sources (NIA, airlines, airports) and cite them in `sources[]`. Keep frontmatter `updated` aligned with any in-body review date.
- **Headings**: never add `## Related guides` inside guide Markdown (the template `src/pages/guides/[slug].astro` auto-renders `<h2 id="related-guides">Related guides</h2>`; use `## Further reading` for manual link lists).
- **Images (4-Tier Hybrid System — always self-hosted under `public/images/`, zero external hotlinking, no AI-generated plastic photos)**:
  1. **Tier 1 — App & Booking UI Walkthroughs**: multi-step mobile app strips (`1200×920` 3-step or `1200×1830` 5-step) on `#faf7f2` paper with `#b3251b` callouts, plus clean annotated Trip.com / Klook / Airalo booking screenshots (`public/images/guides/<slug>-app.jpg` or `.webp`). Visually inspect every generated image before committing.
  2. **Tier 2 — Editorial Brand Infographics**: crisp horizontal comparison/flow graphics (`1200×675` or `1200×800`, `#faf7f2` paper, `#191311` ink, `#b3251b` accent) for rules, timelines, and carrier comparisons (linkable & shareable assets).
  3. **Tier 3 — Curated Royalty-Free China Landmark Photos**: when first-hand photos are not yet available, source authentic **China-specific** city/landmark photos from **Unsplash, Pexels, or Wikimedia Commons (CC0 / CC-BY)** (never generic unrelated stock portraits). Re-encode locally (`1000–1200px` wide `.webp` or `.jpg`, ~100–220 KB, strip EXIF) and **always provide transparent attribution** via frontmatter `heroImage` / `heroAlt` / `heroCredit` / `heroCreditUrl` (for heroes) or `<figcaption>Photo: [Author] / [Source] (illustrative).</figcaption>` (for inline figures).
  4. **Tier 4 — First-Hand Real-World Photos**: horizontal preferred (`1000–1200px` wide, ~100–220 KB, EXIF stripped), gradually replacing Tier 3 photos over time. Embed inline images with `<figure><img src="..." width="..." height="..." loading="lazy" decoding="async" alt="..." /><figcaption>...</figcaption></figure>`.

## Monetization & Outreach Guardrails

- **Monetization**: focus on contextual travel affiliates (Travelpayouts: Trip.com, GetYourGuide, Klook, Airalo) on high-intent pages (hotels, tours, eSIMs). **Never place affiliate links on pure visa/transit-rule claims** and always mark affiliate links `rel="sponsored nofollow noopener"`. No display ads at low traffic.
- **Link building & Reddit**: white-hat only (outdated 144h replacements, tool/stats outreach, helpful forum answers). On Reddit, answer completely without requiring a click (~9 in 10 replies carry no link), disclose `"my site"` when linking, pair visa answers with official NIA links, and never use shorteners or UTMs.
