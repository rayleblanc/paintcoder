# AGENTS.md — Paintcoder: mission, operating rules and continuation plan

> **Read this file first whenever a new AI, developer or collaborator enters Paintcoder.** It is the canonical handoff and decision record. If another document conflicts with this one, follow this file and update the conflicting document rather than creating another parallel plan.
>
> Last consolidated: 2026-12-15. This document records verified connector state and the owner's decisions; re-check live service state before any release or external publication.
>
> **Paintcoder Companion:** full phased plan lives only in [`docs/PAINTCODER_COMPANION_SPEC.md`](docs/PAINTCODER_COMPANION_SPEC.md); current AI provider limits and cascade policy live in [`docs/COMPANION_AI_PROVIDER_MATRIX_2026-12-14.md`](docs/COMPANION_AI_PROVIDER_MATRIX_2026-12-14.md). Presence-first host (not a generic chatbot). Mark phases `[DONE]` there and append the Completed log — do not invent parallel companion plans.
>
> **Note (2026-12-14):** A failed large push briefly corrupted this file on `main`. This version restores mission, plan and Companion wiring. Detailed SEO release evidence remains in `docs/SEO_GEO_INDEXING_STATUS_2026-12-14.md` and related docs.

## 1. Mission — do not change the product identity

Paintcoder is a **personal support page and visual diary** for Rainer, who lives in Nueva Gerona, Isla de la Juventud, Cuba. It explains his real circumstances, makes practical needs understandable, invites direct contact and records authentic updates and verified support.

It is **not** a charity, a painting-services storefront, a painting/coding course, a vibecoder portfolio, a software-agency landing page or a generic maker blog.

**North-star objective:** help improve Rainer's real living and working conditions through useful equipment, practical goods, reliable connectivity, appropriate financial support and a wider network of people willing to help. The aim is a bridge toward greater self-reliance, not a promise of employment, income or success.

## 2. Audience, voice and truth

- Primary acquisition hypothesis: people in the US and Canada who already help individuals; Europe (especially Spain) secondary. Cuban supporters remain welcome.
- English primary; Spanish complete equivalent.
- Direct, dignified, specific. No pity, guilt, sensationalism or false urgency.
- Facts only: age 36, Cuba, paints houses, teaches himself software (often from Android). Electricity/internet limits only if still accurate. No invented hardship, charity status, tax deductibility, donor counts or testimonials.
- Location is Nueva Gerona, Isla de la Juventud, Cuba — never invent another country.

## 3. Needs and support routes

Priorities: (1) capable laptop, (2) portable power station, (3) solar/charging, (4) connectivity, (5) local transport e.g. electric bicycle, (6) phone/headphones, (7) everyday essentials, (8) flexible financial help.

- $2,000 first-stage figure is a historical initial goal, not a verified full budget. No progress bars without ledger proof.
- Crypto: publish only owner-confirmed addresses and exact networks. BTC native; USDT BEP-20 only if that is what the live help pages state.
- Zelle, Cash App, remittances: private coordination; do not invent handles.
- Shipping: directory and caveats in `docs/SEO_GEO_DONOR_RESEARCH.md`. Confirm before anyone buys. Never promise last-mile to the Isle without confirmation.
- Not a registered charity; not tax-deductible.

## 4. Architecture map

- Repo: `rayleblanc/paintcoder`, branch `main`.
- Live: `https://paintcoder.raybg.workers.dev`
- Stack: Workers + Static Assets + D1 + plain HTML/CSS/JS. Zero paid services by default.
- Production D1: `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`). Preview D1: `paintcoder-content-preview` (`7cb82445-9cb8-40e0-989a-b53ff21c08cd`). Never point Preview at Production.
- Key paths: `src/index.js`, `admin/`, `js/`, `style.css`, bilingual HTML, `ways-to-help.html` / `es/como-ayudar.html`, transparency pages, `docs/*`.

## 5. Companion (visitor host)

Canonical plan: **`docs/PAINTCODER_COMPANION_SPEC.md`** (phases **C0–C5**).

Summary:
- **Presence first, LLM second.** Deterministic proactive prompts; model only after explicit engagement.
- C0 preflight → C1 zero-cost presence UI → C2 knowledge + static `/api/companion` → C3 multi-provider LLM with hard budgets → C4 measure → C5 only with evidence.
- Free-tier discipline: no AI on page load; rate limit; daily AI budget; max two providers per request; circuit breaker; static fallback.
- Prefer Groq/Gemini free, then OpenRouter `:free`, Workers AI (10k Neurons/day) last.
- Secrets (AI creates **names** via Cloudflare connector when available; owner only pastes values):
  - `COMPANION_GROQ_API_KEY`
  - `COMPANION_GEMINI_API_KEY`
  - `COMPANION_OPENROUTER_API_KEY`
  - `COMPANION_DAILY_AI_BUDGET`
  - `COMPANION_ENABLED`
- When a phase finishes: mark `[DONE]` and append the Completed log in the Companion spec. Do not re-implement finished phases. Do not create parallel companion plan files.

**Verified continuation state — 2026-12-14**
- C1 presence-layer implementation is committed to `main` through `85e51495c0098f2044c7922ca917842210e189c5`; GitHub Actions run #60 passed syntax checks, Wrangler validation and a no-deploy build.
- C1 now has responsive styling, bilingual launchers on both homepages and both help pages, page-aware chips (including shipping), correct Spanish anchors, visible wallet-address fallback, and a single proactive invitation after 20s (home) / 25s (help).
- C1/C2 **are live in production**. The latest verified production deployment is Worker version 90 (`d804a203-385e-45f6-9c70-7204972245ea`), deployment `07e56b86-a302-46f9-a138-89b2ba1a4290`, at 100% traffic (2026-12-14 23:01:27 UTC). No Workers AI binding is configured.
- Cloudflare's last-24h telemetry: 140 production Worker invocations ended `ok`; 32 `exceededCpu` and 2 `canceled` outcomes belong to isolated preview deployments, not production. No active detected issues. The active production version 78 has no recorded 404 or CPU-limit outcomes in this window; the 404s belong to older/preview versions. `/api/posts` returned 200 in 73 logged calls; `/api/settings` returned 200 in 71; admin status returned 200 in 14, but its first-run status remains `setup_required: true` per the SEO release record. Static assets are served directly, so these Worker logs are not a visitor/page-view count. `BingSiteAuth.xml` is already committed in `main` (commit `da1919bb2f00d1603645440f66795a3e626ed28c`); do not recreate it.
- **Cloudflare deployment behavior:** Workers Builds is connected to this repository with `auto_build_enabled=true`, branch `main`, and production command `npx wrangler deploy`. Every push to `main` automatically deploys to production. Do not push directly to `main` for routine work; use a feature branch and PR, and merge only after the owner approves the release.
- C1/C2 were first deployed in version 87; subsequent asset-exclusion and documentation builds advanced production through versions 88–90. Latest deployment/version 90 is verified above. GitHub Actions run #83 for the latest docs commit completed successfully, including all QA steps.
- C2 adds `POST /api/companion`, bilingual deterministic FAQ answers from `data/companion-knowledge.json`, a 4 KB request-body cap, 500-character message cap, same-origin JSON validation, and 8 requests / 10 minutes per IP hash using the existing D1 rate-limit table with a separate HMAC scope. It does not call an LLM and does not log visitor messages or raw IPs. The frontend only calls it after explicit free-text submission; chips still work locally.
- No Workers AI binding or provider secrets are configured. Keep AI disabled until C2 is smoke-tested and there is evidence to justify it.
- GitHub Actions runs #84, #88 and #89 passed. Run #89 validates the final branch head, including the HTTP suite and static regressions that all four public entry points load the Companion stylesheet/script and that dialog focus is keyboard-accessible. Release QA still pending: visual verification on a physical mobile device and one controlled live check on the production origin. Cloudflare's generated Preview URL for version 90 is **not isolated**: version metadata shows its `DB` binding points to production D1 (`f65c5f13-5bf7-411f-9521-53489b583d71`). Wrangler's `preview_database_id` is used by `wrangler dev`, not by the deployed version binding. Do not send test POSTs to that Preview URL.
- Commit `fadf3d9e0a4cf0c0ef805aa8f98028a58302e5b9` adds `/tests/` to `.assetsignore`; its production build completed successfully as version 88. Later docs-only builds produced versions 89 and 90. The ignore rule keeps tests out of the static asset manifest.

## 5A. Product experience direction — canonical strategy

Paintcoder is not merely a biography with wallets. It is an **evolving personal journey people can discover, understand, explore, follow and support**. Financial and practical help remains the primary outcome; the experience earns attention and trust without turning the site into a social network.

Canonical detailed plan: **[docs/PAINTCODER_EXPERIENCE_PLAN.md](docs/PAINTCODER_EXPERIENCE_PLAN.md)**. Read it before redesigning pages, changing conversion flows, adding progress features, or proposing new engagement mechanics.

The experience has three top-level areas:
1. **The Story** — person, starting point, circumstances, values and ambitious but honest future goal.
2. **The Journey** — chronological real updates, owner-approved photos, milestones, setbacks, lessons and documented outcomes.
3. **Make It Happen** — prioritized needs, what each enables, and ways to help financially or practically.

The visitor path is: **Discover → Understand → Explore → Follow → Participate → See what happened.** The Companion connects these areas but is not the product itself.

Strategic rules:
- Use curiosity, visible progress, personal relevance, trust and visitor agency; never fake scarcity, popularity, testimonials, donor counts, urgency or outcomes.
- An ambitious “million-dollar future from a small Cuban island” headline may be tested as a clearly stated aspiration, never as a current achievement or guarantee. Compare it with a direct stability/work-focused headline when traffic supports a meaningful test.
- Show progress only from confirmed facts. Separate planned, in-progress, completed, owner-reported and unknown. Wallet copy is not proof of payment.
- Use authentic owner-approved photos only; keep updates meaningful rather than frequent for frequency's sake.
- Offer private questions, suggestions, practical offers and opportunities. No public feed, follower counts, likes, or Facebook-clone mechanics.
- Keep the experience bilingual, accessible, fast on slow connections, mobile-first, and within zero-budget/no-card constraints.
- Measure useful aggregate actions without raw messages, PII, fingerprinting or invasive tracking.

Delivery order and acceptance criteria live in the experience plan. Do not create parallel strategy documents; update that plan and this handoff when decisions change.

## 5B. Experience implementation handoff — E1

- E1 is merged to `main` via PR #12 (squash commit `7b4391402f8fa7314e632f1ba07029da6117c7b0`). The discovery cards and five bilingual story chapters are now part of the production codebase.
- E1 first slice adds the three visitor paths to both homepages: The Story / The Journey / Make It Happen (Spanish equivalents), with matching section anchors and responsive, reduced-motion-aware cards.
- The homepage previously contained two `id="latest-list"` elements. `js/site.js` uses `getElementById`, so the hidden placeholder could capture the script update instead of the visible updates area. E1 removes that duplicate from both languages.
- Existing `/wall` and `/es/novedades`, D1-backed posts, admin photo publishing, and `/media/:id` remain the journey foundation. No new feed, database table, storage vendor, analytics or production configuration is introduced.
- PR #12 is merged. GitHub Actions runs #107 (PR head) and #108 (main after merge) passed every step: Worker/browser syntax, full Node tests including `tests/site-experience.test.mjs`, Wrangler validation, isolated local D1 Companion HTTP smoke test, and Cloudflare dry-run build. Both homepages have three path cards, five navigable story chapters, one `latest-list` mount, and unique IDs.
- Release workflow: finish a coherent slice, run full QA and inspect production/preview logs, then merge it to `main`; do not leave completed work parked in an open PR. `main` auto-deploys, so verify the resulting Cloudflare production version and its bindings after each merge. Never call a change deployed until the active 100% deployment confirms it. Preview URLs may bind to production D1: never use them for POST smoke tests.

## 6. Execution plan (ordered)

### P0 — Source of truth
Read this file, README, live Worker/D1 state before editing. Do not guess deployment state.

### P1 — Verify site before new features
Live EN/ES pages, contact, admin, SEO basics, mobile, low-bandwidth.

### P2 — Owner operations on Android
Admin login, photo publish, comments, contact settings. No private data leaks.

### P3 — Donor clarity and logistics
Laptop + power first; shipping directory honest; no invented payment handles.

### P4 — Measured social
Facebook Page and YouTube connected via Windsor when available. Owner approves every post. No mass unsolicited messages. No paid ads by default.

### P5 — Measurement
Search Console / Bing / Cloudflare analytics as available. Track qualified contact and real help, not vanity alone.

### P-Companion — Visitor host
Execute `docs/PAINTCODER_COMPANION_SPEC.md` in phase order. C1 may ship before C3 if C0 is green.

### P6 — Release and handoff
QA, Preview vs Production D1, explicit approval for material production releases. Close work with commit/deploy references.

## 7. Rules for every AI/developer

1. Start here; then README and relevant `docs/*`, especially **`docs/PAINTCODER_COMPANION_SPEC.md`** for the host.
2. Inspect live connector and Cloudflare state; do not trust old claims.
3. Prefer connected tools (GitHub, Cloudflare, Forminit, Windsor) over asking the owner to do manual work he cannot do offline.
4. Owner is on Android with limited power and slow internet — mobile-first, low-bandwidth workflows.
5. Zero-budget / no card unless owner explicitly approves a paid dependency.
6. Never invent facts, hardship, addresses, payment handles, or indexing success.
7. Never print secrets, setup keys, or private admin material.
8. Do not use Bvelt business accounts for Paintcoder content.
9. Prefer smallest shippable slice; mark completed plan items done to avoid loops.

## 8. Release notes pointer

Detailed SEO/GEO indexing verification, IndexNow, and production deploy IDs for 2026-12-14 are in `docs/SEO_GEO_INDEXING_STATUS_2026-12-14.md` and the implementation log. Re-check live state before claiming what is deployed.

Admin first-run setup may still be required on Production (`setup_required`). Never read or share the one-time setup key in chat.


## Companion C3 implementation note — 2026-12-14

C3 is merged to `main` via PR #11 (squash commit `cd5e8fc42c81c6c66858b901b5951c33c1c2cdf7`) and deployed in Cloudflare Worker version 93 at 100%. Production settings confirm the `AI` binding and `COMPANION_ENABLED=true`; the existing production D1 contains `pc_setup` for daily counters and cooldowns. The cascade is Groq → Cloudflare Workers AI → Gemini → OpenRouter, with FAQ-first routing, provider caps/cooldowns, at most two attempts per visitor turn, and no-key Cloudflare fallback. No provider API keys were added. First controlled live inference and provider-counter verification remain pending; do not use a Preview URL for POST testing because its D1 may be production.
