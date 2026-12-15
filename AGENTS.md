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

It is **not** a charity, a painting-services storefront, a painting/coding course, a software-agency landing page or a generic maker blog. It is not a Bvelt sales page or a generic portfolio; however, it may include a concise, factual cross-link to Bvelt as a separate product being built in parallel.

**North-star objective:** help improve Rainer's real living and working conditions through useful equipment, practical goods, reliable connectivity, appropriate financial support and a wider network of people willing to help. The aim is a bridge toward greater self-reliance, not a promise of employment, income or success.

## 2. Audience, voice and truth

- Primary acquisition hypothesis: people in the US and Canada who already help individuals; Europe (especially Spain) secondary. Cuban supporters remain welcome.
- English primary; Spanish complete equivalent.
- Direct, dignified, specific. No pity, guilt, sensationalism or false urgency.
- Facts only: age 36, Cuba, paints houses, teaches himself software from an Android phone, and currently has no computer available for development. Electricity/internet limits only if still accurate. Country-based access barriers are real but must be described precisely. No invented hardship, charity status, tax deductibility, donor counts or testimonials.
- Location is Nueva Gerona, Isla de la Juventud, Cuba — never invent another country.

## 2A. Cuba-specific digital access barriers — owner-confirmed

- Rainer's obstacles include more than equipment, electricity and slow internet. Country-based restrictions can affect access to work platforms, payment gateways, AI/developer tools, online stores, account verification, cards, billing and withdrawals.
- Verified examples: Upwork excludes people located in Cuba and Cuban nationals; Stripe lists Cuba among prohibited/high-risk jurisdictions; Google's published regional list for Google AI Studio/Gemini API does not include Cuba. Google also notes that some business services are restricted in Cuba. These examples do not mean every Cloudflare, Firebase, Google or AI product is unavailable; verify each exact service and use case.
- VPN may help reach a website but does not create eligibility or override provider terms, sanctions, KYC, payment, billing or payout rules. Never recommend false location, borrowed identity or using another person's payment credentials to bypass restrictions.
- Bvelt's domain was paid for by a cousin, who also made an initial Stripe setup possible. That Stripe account is not Rainer's; he has no dashboard/settings access or independent payment visibility. Never describe it as a payment system he controls.
- The narrative must show agency: Rainer is actively learning and building; the missing piece is fair, compliant access to the infrastructure that lets him find work, use tools and receive payment.
- Sources and detailed copy rules: `docs/PAINTCODER_HANDOFF.md` section 40 and `docs/PAINTCODER_EXPERIENCE_PLAN.md` section 31.

## 3. Needs and support routes

Work-enabling priorities: capable laptop, portable power station, compatible solar/charging, reliable connectivity, local transport, and dependable phone/headphones. Everyday needs are equally real and must never be omitted from the story or outreach: food, clothing, shoes/footwear, household essentials and flexible practical/financial help. Do not frame basic daily needs as less important simply because equipment enables work.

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

**Verified continuation state — 2026-12-15**
- C1 presence-layer implementation is committed to `main` through `85e51495c0098f2044c7922ca917842210e189c5`; GitHub Actions run #60 passed syntax checks, Wrangler validation and a no-deploy build.
- C1 now has responsive styling, bilingual launchers on both homepages and both help pages, page-aware chips (including shipping), correct Spanish anchors, visible wallet-address fallback, and a single proactive invitation after 20s (home) / 25s (help).
- Latest verified production release: Cloudflare Worker version 105 (`ab35bf8c-9b50-46fd-ac69-81f15eaf58e8`) is active at 100% (2026-12-15 01:57:29 UTC). It includes the bilingual story/journal route fixes, first-party favicon, private inbox guidance, and the phone photo editor that preserves/reorders/removes existing galleries while appending new compressed photos. Version metadata confirms `DB` uses production D1 (`f65c5f13-5bf7-411f-9521-53489b583d71`), with `AI` and `COMPANION_ENABLED=true`; secrets bindings are present. Always verify the current deployment before runtime changes.
- Cloudflare telemetry snapshot (2026-12-14 00:35–2026-12-15 00:35 UTC): production host `paintcoder.raybg.workers.dev` recorded 142 Worker requests (99 status 200, 43 status 404). The 404s break down as `/favicon.ico` (17), `/REDACTED.txt` (10), `/BingSiteAuth.xml` (7), `/es/novedades.html` (2), `/es/novedades` (2), and five one-off paths (`/ledger.json`, `/v1/models`, `/media/og`, `/api/status`, `/contact`). `BingSiteAuth.xml` exists in the repository, so verify it is served after the next asset deployment; the other unusual paths resemble browser defaults or generic probes, not evidence of a broken core flow. Verified bot categories: 20 Security and 4 Search Engine Crawler; 118 requests had no verified category. Country aggregation: US 134, CA 4, FR 2, AU 1, FI 1. User agents include Linux/Windows/Android Chrome plus 8 HeadlessChrome and 7 curl requests; these labels do not identify people. A small number of Facebook `fbclid` referrers indicate link-related traffic but could be previews/proxies. No human visitor count can be established from Worker request logs. Across preview hosts there were 32 `exceededCpu` outcomes and 2 canceled outcomes; none belonged to the production hostname. Cloudflare reported 0 active issues. These are Worker requests, not unique visitors or page views.
- **Cloudflare deployment behavior:** Workers Builds is connected to this repository with `auto_build_enabled=true`, branch `main`, and production command `npx wrangler deploy`. Every push to `main` automatically deploys to production. Use a short-lived feature branch and PR for coherent changes; merge after full QA and log review, then verify the active 100% production deployment. Do not leave completed PRs open or claim deployment before Cloudflare confirms it.
- Historical C1/C2 rollout: versions 87–90 introduced the presence UI, knowledge, shared assets and static publishing hardening. Later feature releases through version 97 supersede that original rollout.
- C2 adds `POST /api/companion`, bilingual deterministic FAQ answers from `data/companion-knowledge.json`, a 4 KB request-body cap, 500-character message cap, same-origin JSON validation, and 8 requests / 10 minutes per IP hash using the existing D1 rate-limit table with a separate HMAC scope. It does not call an LLM and does not log visitor messages or raw IPs. The frontend only calls it after explicit free-text submission; chips still work locally.
- C3 AI is enabled in production through the Cloudflare Workers AI binding; Cloudflare is the no-key fallback. No Groq, Gemini or OpenRouter secrets were added. The first controlled live free-text inference and provider-counter verification remain pending.
- GitHub Actions runs #107–#114 passed the E1/C3/E3 release gates. Run #121 passed on the Bvelt cross-link PR head, including Worker/browser syntax, deterministic Companion tests, Wrangler validation, isolated local D1 HTTP smoke tests and a no-deploy Cloudflare build. Remaining checks are a physical-device visual/keyboard review and one controlled production-origin AI inference. Preview URLs may bind to production D1: do not send test POSTs to a Preview URL.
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
- E3 first slice is merged via PR #14 (`34ecf75a69e5b2c7533d7f0bcf88d50f43ea75f6`): all eight need cards explain what each need could enable and the relevant limitations/non-guarantees in both languages. Runs #113 and #114 passed; Cloudflare version 95 is active at 100% with the updated static assets.
- Release workflow: finish a coherent slice, run full QA and inspect production/preview logs, then merge it to `main`; do not leave completed work parked in an open PR. `main` auto-deploys, so verify the resulting Cloudflare production version and its bindings after each merge. Never call a change deployed until the active 100% deployment confirms it. Preview URLs may bind to production D1: never use them for POST smoke tests.



## 5C. Visitor-centered participation and conversion

- Paintcoder's primary outcome remains real financial and practical support for the owner. A visitor-centered experience earns trust and makes useful action easier; it does not replace the objective with chat, social engagement or entertainment.
- Welcome useful help in many forms: financial/crypto contributions, compatible goods, professional ideas, contacts, opportunities, conversation and sharing. Keep the primary financial-support route visible and straightforward for visitors ready to contribute.
- Target English-speaking markets and Europe, including crypto holders, retirees, professionals and people with financial capacity, without stereotyping or profiling visitors. English-first acquisition with full Spanish parity.
- Companion is a calm bilingual host: answer accurately, explain the next useful step and respect the visitor's choice. Never guilt, flatter, simulate intimacy, pressure, congratulate donations, or use persistent profiles/cross-session persuasion.
- No public social network: no profiles, follower counts, likes, public comments/chat, donor rankings, streaks, points, badges or endless feed. Keep the existing private contact flow and chronological journey.
- Wallet copy, chat, form submission, shares and visits are intent signals—not proof of a contribution. Financial help counts only when receipt is confirmed. Keep updates evidence-based and donor privacy protected.
- Every shipped slice must be marked complete in the canonical plan and this handoff with commit, QA and production deployment evidence. Do not reopen completed work without a reproducible defect or explicit owner request. Finish and verify the current release before starting another slice; no endless redesign loop.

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
9. Describe Bvelt as **in production and actively developing/evolving**. It is a separate product for contractors and local service businesses; Paintcoder may link to it as proof of active software work and a path for interested business owners, but never merge the two brands, datasets, customer leads, support records, or purposes. Never claim Bvelt is finished or invent customers, revenue, testimonials, case studies, or outcomes.
10. Prefer smallest shippable slice; mark completed plan items done to avoid loops.

## 7A. Payment-route clarity handoff

- Public crypto routes are native BTC on the Bitcoin network and USDT on BNB Smart Chain (BEP-20) only. Do not mention USDC as a public receiving option unless the owner confirms a supported address/network and the pages are updated together.
- Homepage EN/ES payment copy must match those exact routes and link to `/ways-to-help#money-options` or `/es/como-ayudar#money-options`. The detailed wallet cards and irreversible-transfer warning remain on those pages.
- Wallet display/copy is not proof of payment, balance or on-chain verification.

## 8. Release notes pointer

Detailed SEO/GEO indexing verification, IndexNow, and production deploy IDs for 2026-12-14 are in `docs/SEO_GEO_INDEXING_STATUS_2026-12-14.md` and the implementation log. Re-check live state before claiming what is deployed.

Admin first-run setup may still be required on Production (`setup_required`). Never read or share the one-time setup key in chat.


## Companion C3 implementation note — 2026-12-14

C3 is merged to `main` via PR #11 (squash commit `cd5e8fc42c81c6c66858b901b5951c33c1c2cdf7`) and included in Cloudflare Worker version 97 at 100%. Production settings confirm the `AI` binding and `COMPANION_ENABLED=true`; the existing production D1 contains `pc_setup` for daily counters and cooldowns. The cascade is Groq → Cloudflare Workers AI → Gemini → OpenRouter, with FAQ-first routing, provider caps/cooldowns, at most two attempts per visitor turn, and no-key Cloudflare fallback. No provider API keys were added. First controlled live inference and provider-counter verification remain pending; do not use a Preview URL for POST testing because its D1 may be production.

- PR #16 is merged to `main` as `468147bc7b2d32f03c7411fc3954b49c1ace735a`. Cloudflare Workers Build `503703b0-f530-4c5c-a83e-4a807405d045` completed successfully; Worker version 97 is active at 100%. Version metadata, not the intermediate build summary, is authoritative for binding verification and confirms production D1 `f65c5f13-5bf7-411f-9521-53489b583d71`, `AI`, and `COMPANION_ENABLED=true`. No active Cloudflare issues. GitHub has zero open PRs after the merge.


E4 payment clarity is merged to `main` as `6096346e5cc4d9eba049a858594d23cbb25aba37`; GitHub QA #127 passed 27 tests and Cloudflare Worker version 98 is active at 100%. The existing Forminit form `Paintcoder Contact` (`ujh1gi1e8xa`) is active, public, V1, and had no reported delivery/workflow issues in the 14-day health check. Its current inbox count is one; do not expose submission contents or contact details in public pages. The contact-routing slice adds a distinct Bvelt business-inquiry category in EN/ES while retaining the same private form endpoint. Keep Paintcoder support and Bvelt business inquiries logically distinct; do not merge their customer data or accounts. Owner response workflow is operationally documented in section 7B; Forminit inbox triage and Gmail notification delivery are verified, while replies remain owner-reviewed and owner-sent. The sole current QA submission is read/cancelled and annotated privately; it is not a real inquiry or lead.


## 9A. Owner contact inbox — verified handoff (2026-12-15)

The existing Forminit form `Paintcoder Contact` (`ujh1gi1e8xa`) remains the only private intake point. It is active/public/V1. Its email notification workflow has a successful delivery entry; the current inbox count is one. Do not expose submission content or sender identity in public content, and do not treat that single record as proof of a human supporter, qualified lead, or outcome.

Forminit provides inbox read/unread and star flags, private team notes, and statuses `open`, `in_progress`, `done`, `cancelled`. The sender email is part of the submission schema. Owner replies are sent personally from the owner's email app; the Forminit notification is not itself a reply. No auto-reply or outbound message was enabled.

Operating sequence:
1. Review the category and message in the private Forminit inbox.
2. Mark read after review; star only if follow-up is needed.
3. Set `in_progress` while preparing or awaiting a response.
4. Reply personally by email when appropriate; record only a minimal private note such as "replied; awaiting response".
5. Set `done` after handling; use `cancelled` for spam/duplicates or genuinely non-actionable items.
6. Treat negative feedback as valid input unless it is spam, abuse, threats, illegal content, privacy violations, or operational safety risk.

Keep Bvelt business inquiries logically separate from personal-support conversations. Do not auto-forward, sync, or transfer records between products. Do not send messages on the owner's behalf without explicit approval.


## 7B. Private contact inbox and owner response workflow

- The single active Forminit form is `Paintcoder Contact` (`ujh1gi1e8xa`). English and Spanish forms, including the Bvelt business-inquiry category, use this same private endpoint. Do not create a second form or merge Paintcoder records with Bvelt systems.
- Owner triage is performed in Forminit's private submissions inbox. Use its workflow states consistently: `open` = not reviewed; `in_progress` = reviewed and awaiting owner action or reply; `done` = handled/closed; `cancelled` = spam, duplicate or withdrawn. Star time-sensitive or follow-up items; add concise internal notes for context. Notes are visible to people with access to the form inbox, not public visitors.
- Read and assess a submission before replying. Negative feedback is valid feedback; do not close it merely because it is critical. Only spam, threats, abuse, illegal content, or privacy/safety violations warrant moderation.
- Reply through the submitter's supplied channel only when the person provided a usable reply address and the message reasonably invites a response. Verify the recipient and content first. Prepare a Gmail draft for owner review; never auto-send, infer an address, expose a submission publicly, or promise help, money, shipping, delivery dates or outcomes without confirmation.
- Forminit status/notes are internal workflow metadata, not evidence that a need was met or support was received. Keep message bodies, email addresses and attachments out of analytics and public journey posts.
- The current Forminit connector supports listing/reading submissions, status changes, stars and internal notes; it does not itself provide a direct reply action. Gmail can prepare a draft when a verified recipient is available. Owner approval remains the send boundary.
- Keep this workflow mobile-first: check unread/open items, review, set `in_progress`, draft a reply if appropriate, then mark `done` only after the response/action is actually complete. Leave unanswered items open or in progress rather than silently closing them.


## 9C. Current owner inbox reality — 2026-12-14

The Forminit form `Paintcoder Contact` (`ujh1gi1e8xa`) is active/public/V1. The live inbox check found one record: a ChatGPT-referrer QA test, already read and `cancelled`, with a private note recording its test origin. Its `sender.email` matched the connected owner's own address, so it is not a third-party reply address or independent visitor inquiry. Do not expose its content or personal data, revive it for testing, or count it as human engagement, a donor, customer or Bvelt lead.

Important correction: a form may support a sender/email field in general, but that does not mean a particular submission contains a usable email address. Inspect each submission's actual fields before creating any reply. If a valid address exists, Gmail may prepare a draft for owner review; never infer a recipient or auto-send. If there is no address, leave the conversation in Forminit and do not fabricate a response channel.

Forminit currently supplies private inbox listing/detail, read/star flags, statuses (`open`, `in_progress`, `done`, `cancelled`) and internal notes. It does not provide a direct reply action. There is no Paintcoder owner-facing inbox UI or automatic reply flow implemented. Keep the private inbox workflow separate from Bvelt customer systems. The detailed operating boundary is in `docs/PAINTCODER_EXPERIENCE_PLAN.md` §9B.


## 9D. Paintcoder production logs and route fix — 2026-12-15

Latest Cloudflare Observability review used the exact production host `paintcoder.raybg.workers.dev` and a 24-hour UTC window. Production: 148 events (105 HTTP 200, 43 HTTP 404), with no production-host 401/500 or CPU-exceeded/canceled outcomes. Most 404s were missing favicon requests (17), automated challenge/Bing verification probes (17 combined), and four Spanish journal alias requests; five other one-off probes were not published routes. The existing `es/novedades.html` page and `wall.html` page are the intended targets.

Account-wide telemetry also contained preview traffic: 32 CPU-exceeded and 2 canceled media requests on preview hosts. Keep those separate from production; do not report them as production failures. The 147 production requests are not 147 people. Country and user-agent signals are not enough to prove unique humans, owner traffic, or ChatGPT attribution.

PR fix: serve `/favicon.ico` from `/assets/favicon.svg`, explicitly serve `/wall` from `/wall.html` and `/es/novedades` from `/es/novedades.html`, and include the aliases in `assets.run_worker_first`. Tests cover the route mapping. Verify CI, merge to main, and confirm the Cloudflare deployment and active version before declaring complete.


## 9B. Phone photo editor — preserve existing galleries

The admin photo editor loads existing images on edit and submits an explicit ordered `image_manifest`. Existing images are retained unless explicitly removed; reorder, removal, alt-text edits and new compressed images are saved together. The Worker validates every retained ID against the post, requires each uploaded file to appear exactly once in the manifest, validates MIME type/signature/size, enforces four total photos and applies updates in one D1 batch. Do not revert to deleting the full gallery whenever new photos are uploaded.

This is a mobile publishing workflow improvement; do not use R2 or paid services. Tests cover the editor/Worker contract.


## 9C. Current release and telemetry closeout — 2026-12-15

- PR #30, `Preserve existing photos when editing stories`, is merged to `main` as `2b3a4d439aaae2fa2f368273dc9b35347a989e7d`. GitHub QA run #49442593269 passed (32 tests, 0 failures); Cloudflare preview build completed successfully before merge.
- Production Cloudflare Build `c8541f5c-f2c7-41d5-b70d-1feb5c9d3655` completed successfully. Worker version 105 is active at 100%; version metadata confirms the production D1 ID `f65c5f13-5bf7-411f-9521-53489b583d71`. There are zero open PRs.
- Latest 24-hour Worker telemetry snapshot: 327 total events, 148 production/no-preview events (105 HTTP 200, 43 HTTP 404) and 179 Preview events. No production CPU-exceeded/canceled outcomes or active Worker issues. The 32 `exceededCpu` outcomes and two canceled media requests belong to Preview deployments, not production.
- Production 404s include missing `favicon.ico` and the Spanish journal aliases from earlier versions; the favicon and route-alias fixes are now included in production v105. Remaining probes include Bing verification, crawler/security probes and non-published paths. Do not treat all 404s as broken visitor journeys.
- The 148 production events are not 148 visitors. Browser-like user agents, Google InspectionTool, Bingbot, curl and preview referrals appear in the data; attribution to the owner, ChatGPT or independent humans is not reliable. The `chatgpt.com` referral evidence observed was on Preview hosts, not proof of production visits.
- Forminit remains the single private intake. Its sole QA submission is already read/cancelled and privately annotated; it is not a real inquiry or lead. No automatic replies or data transfer to Bvelt.


## 10. Latest continuation — E3 practical explainers CLOSED

- E3's two bilingual native HTML explainers are complete and merged to `main` via PR #32, commit `30a9a2b41d4ace8c2ad588696e36ce1b7b274972`. They explain the practical software-work setup (laptop, power, compatible solar and connectivity) and everyday stability/local mobility (phone, transport and essentials).
- They are illustrative only: no supplier prices, forecasts, promised income, delivery guarantees or invented milestones. They work without JavaScript, are keyboard-operable, and add no third-party service or database.
- GitHub QA #49443907788 passed 33/33 tests and the Companion HTTP smoke suite; Wrangler dry-run read 331 assets (63.12 KiB; gzip 16.45 KiB).
- Cloudflare Workers Build `490555fa-7aff-40e6-8d4c-03f61ff71241` completed successfully. The secret-only follow-up deployment is version `2c7e1803-9bd8-4a00-a232-507bdebca21a` at 100%. Production smoke verification of the newly shipped bilingual content remains a separate release check; do not claim it from build success alone.
- The three optional external provider secret slots now exist in Production with empty values: `COMPANION_GROQ_API_KEY`, `COMPANION_GEMINI_API_KEY`, `COMPANION_OPENROUTER_API_KEY`. The owner only needs to paste real keys into Cloudflare Secrets when ready. Until then, Workers AI remains the no-key fallback. No API values were exposed or committed.
- Next work is not another E3 redesign. Close the current release checks, then prioritize the remaining high-value journey/progress, owner inbox response, SEO/GEO verification and Companion live smoke tests. Mark each closed item in the canonical plan; once the bounded launch blockers are closed, move to maintenance rather than extending the roadmap indefinitely.


## 10A. Product-intent SEO/GEO acquisition

- Do not target only donation queries. Also reach people already researching products that overlap with verified owner needs: laptop, phone, portable power station/EcoFlow-type device, solar/power accessories, practical electric mobility and crypto contribution methods.
- The bridge is voluntary and contextual: a shopper may choose to fund/source a compatible item or connect a supplier. Never guilt, imply they should buy two, fabricate urgency, or pretend Paintcoder is a store, affiliate or product-review site.
- Publish only a small number of substantial need pages after the owner confirms exact specs, priority, acceptable alternatives and realistic delivery/customs/last-mile logistics. No doorway pages or invented product prices/reviews.
- Each page explains why the item matters, verified compatibility, unknowns, shipping feasibility, how to ask before buying, and both practical and financial ways to help. Keep the financial-support CTA obvious.
- Use English-first acquisition with Spanish parity, canonical/hreflang/sitemap consistency, answer-first content, original evidence and accurate entity facts. Use structured data only when it truthfully describes the content; never mark Paintcoder as a merchant or claim guaranteed AI visibility.
- Measure product-intent discovery separately from qualified offers, contacts and confirmed contributions. Impressions, clicks, wallet copies and chat messages are not donations.
- Follow the bounded rollout in the canonical experience plan. Do not expand into an endless SEO content factory.


## 10B. Proactive opportunity discovery — mandatory

Do not operate Paintcoder as a passive ticket executor. The owner should not have to invent every acquisition channel, visitor-experience improvement, trust mechanism, practical sourcing route or operational improvement.

Before each meaningful work slice:
- Scan the canonical experience plan and current repository/production evidence.
- Look proactively across audience/search intent, relevant communities and partnerships, product-intent discovery, visitor clarity/conversion, practical equipment sourcing, trust/evidence, mobile/low-bandwidth usability, owner inbox/publishing operations and reliability.
- Use already-connected tools and public research when they materially answer a question; distinguish verified facts from hypotheses.
- Bring forward only the strongest few ideas, with the problem, expected mechanism, evidence, cost/constraints, smallest test and success measure.
- Prioritize support completion blockers, trust, useful visitor actions, credible discovery and owner workload before cosmetic work.
- Update the canonical plan when an idea changes strategy. Do not create parallel strategy documents.
- Do not turn ideation into endless audits or a feature factory. Time-box research, test cheaply, implement the smallest useful slice and close it.
- Preserve zero-budget/no-card constraints, mobile/Android and low-bandwidth operation, owner approval boundaries, privacy, and truthful reporting.
- Finish in `main`; run relevant QA, inspect production logs, verify the active 100% Cloudflare deployment, and leave no abandoned open PRs.

A useful assistant is expected to anticipate opportunities and recommend the next best action—not wait for the owner to discover and request every improvement.

## 10C. Canonical cross-chat handoff
- Read docs/PAINTCODER_HANDOFF.md at the start of a new chat or when another AI takes over. It summarizes the mission, guardrails, owner constraints, completed work, verified state and next bounded actions.
- Keep it synchronized with docs/PAINTCODER_EXPERIENCE_PLAN.md, docs/PAINTCODER_COMPANION_SPEC.md and this file after meaningful changes.
- The experience plan remains the strategy source of truth; the handoff is a concise continuation index, not a competing roadmap.



## 10D. Latest production verification — 2026-12-15 03:06 UTC

This section supersedes older release snapshots above where they describe the active production Worker or journal route status.

- Journal routing defect found in production telemetry: /wall and /es/novedades returned HTTP 307 because the Worker rewrote extensionless paths to .html while the asset handler could redirect back to the extensionless path.
- Fixed in PR #33, squash commit b0b3b09936fe9d0421a4a62cf3c790c9888b8bcf: removed both routes from assets.run_worker_first and removed the redundant Worker rewrites. Cloudflare Static Assets now resolves the extensionless archive routes directly.
- GitHub QA #187 passed on the PR head; post-merge QA #188 passed all 33 deterministic tests, isolated local-D1 Companion HTTP checks, bilingual journal-route HTTP smoke tests, Wrangler validation and dry-run build. IndexNow #28 succeeded. PR #33 is merged; no open PRs remain.
- Latest production deployment verified through Cloudflare Worker deployment metadata: deployment 0dca4043-e4f5-42db-b1a6-c79a459d615a, Worker version fef6fe8f-96a6-4e71-a0c0-56d7b3ce798c, 100% traffic, created 2026-12-15 03:05:40 UTC. Production D1 remains paintcoder-content (f65c5f13-5bf7-411f-9521-53489b583d71). Cloudflare active Worker issues: 0.
- Live production fetches now successfully return /wall (English) and /es/novedades (Spanish), with correct page titles, canonicals and language metadata. Keep both routes in the 10-URL sitemap.
- Google Search Console UI, property https://paintcoder.raybg.workers.dev/: /sitemap.xml submitted and last read 14 Dec 2026; status Correcto; 9 discovered pages, 0 videos, no sitemap errors/warnings. Page indexing coverage still says data is processing; it does not yet provide indexed/error/excluded counts. Do not describe 9 discovered as 9 indexed. Windsor Search Console connector returned no Paintcoder rows in this check; the authenticated GSC UI is the evidence for sitemap status.
- Forminit remains the only private contact inbox. The public EN/ES form is embedded on both homepages and notification delivery succeeded for the single QA submission; that submission is cancelled and is not a real inquiry or lead.
- Next bounded work: verify the Search Console indexing report after processing; prepare an owner-confirmed itemized equipment/delivery budget before retaining or changing the public $2,000 planning figure or introducing any progress bar. Do not publish dental specifics without explicit approval of exact wording.


## 5D. Universal-life story, autonomy and open-ended reach — 2026-12-15

The owner clarified the narrative: Paintcoder should communicate a universal, ordinary goal—home, family, food, clothing, health, meaningful work and dignity—without pity framing. The owner is actively working toward that life and invites people to participate voluntarily in many ways. Do not imply rescue or guaranteed outcomes.

- First screen: who / what / why / how within 10–20 seconds; a self-directed 30-second story is a testable hypothesis, not a forced funnel.
- Visitor path: discover → understand → explore needs → choose a voluntary action → see what happened. No forced chat, modal trap, guilt, fake urgency or artificial scarcity.
- The owner values personal replies, but low power/bandwidth and Android-first access require autonomy. Deterministic bilingual FAQ first; AI may ground answers in approved facts, translate, classify, summarize, detect spam and draft replies. High-risk/personal/financial/health/shipping/high-value matters go to owner review. Never impersonate the owner or auto-send personal statements. Batch a compact digest into the existing private inbox; no extra inbox, raw message logs or visitor profiling.
- Explore non-standard uses of APIs/AI/platforms: public machine-readable fact summary, JSON-LD, OG metadata, RSS/Atom, citeable progress feed, one approved update repurposed into bilingual low-weight formats, search/AI answer discovery, topic communities, newsletters, maker/diaspora directories, build-in-public artifacts, visual discovery, permission-based QR/print, browser/API research into public rules/catalogues, AI question clustering/fact-check/accessibility/link checks, and Cloudflare caching/static fallback.
- These are hypotheses, not proven channels. Run no more than two experiments at once; document audience fit, zero-cost feasibility, privacy/platform risks, smallest test, meaningful outcome and stop/scale criteria.
- Reach people by contextual relevance, not person-level targeting. Do not infer wealth, vulnerability, age, health or sensitive traits. A wealthy donor, a worker, a student, a technician or someone who only shares should all be able to participate without assumptions.
- Full strategy and acceptance criteria: docs/PAINTCODER_EXPERIENCE_PLAN.md section 26 and docs/PAINTCODER_HANDOFF.md section 26. Keep both synchronized after meaningful decisions.


## 11. Owner-authorized external publishing cadence — 2026-12-15
- The owner explicitly requires at least five new Paintcoder social publications each night before sleep. This is an external distribution cadence, not an instruction to invent a new website Journey milestone every day.
- An enabled daily automation targets approximately 19:00 in America/Havana and aims for five total publications: two distinct posts on the connected Facebook Page "Things I Think" and three distinct Pins on the dedicated Pinterest board "Paintcoder — Practical Help in Cuba". The schedule is flexible; verify each run's actual result before claiming completion.
- Publishing is authorized on those two exact destinations only. Do not post to Facebook groups, contact people privately, change account profile identity/website, or publish on other platforms without the relevant permission and channel review.
- Rotate topics across the full life context: food, clothing, shoes, home and stability, house-painting work, software learning, remote-work opportunities, advice, introductions, internet/mobile data, electricity, tools and equipment. English-first with Spanish parity where useful.
- Keep all claims factual and dignified. Paintcoder is a personal initiative, not a registered charity. No fake urgency, fabricated support/results, donor counts, income, testimonials, guilt or pressure. Do not turn every publication into a cash request.
- The first five-post batch is recorded in docs/PAINTCODER_HANDOFF.md section 30 and the distribution rule in docs/PAINTCODER_EXPERIENCE_PLAN.md section 30. Inspect the automation's run record and connector IDs/URLs; scheduled does not mean published.
