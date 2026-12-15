# Paintcoder Companion — executable plan for any AI opening this repo

> **Canonical implementation plan for the visitor companion.**  
> Read `AGENTS.md` first for mission and global rules. This file is the only place that defines *how* to build the Companion.  
> When a phase or task is finished: mark it `[DONE]`, move a one-line note into the **Completed log** at the bottom, and **do not re-implement it**.  
> Last updated: 2026-12-14.

---

## 0. Why this exists (read before coding)

Paintcoder needs more than a chatbot that waits for questions.

The Companion is Rainer’s **digital host and advocate** while he is offline (often offline: limited electricity and slow internet from Nueva Gerona, Isla de la Juventud, Cuba). Its job is to:

1. Keep a serious visitor from abandoning the page without understanding the story.
2. Answer real doubts with **only authorized facts**.
3. Reduce friction to a **concrete next step** (read story, priority need, copy wallet, contact).

It is **not**: a generic AI, a charity bot, a guilt engine, a sales funnel, or an agent that acts outside this website.

Tone: calm, clear, respectful, bilingual. No pity theater. No invented hardship. No pressure. Treat the visitor as a person, not a wallet. Never simulate intimacy, flatter, guilt, profile wealth, congratulate donations, or optimize for chat volume. A visitor may have money, crypto knowledge, professional expertise, an idea, a useful contact, or only a question; help them find the most relevant action without implying all actions are equivalent to money received.

Success is measured by **understanding + action**, not by chat volume.

---

## 1. Design principles (non-negotiable)

1. **Presence first, model second.** Most value comes from contextual, deterministic prompts. LLM only after the visitor chooses to engage.
2. **Facts are code/data, not model memory.** Curated knowledge lives in versioned files (and optional D1 reads). The model may phrase; it may not invent.
3. **One proactive invitation per session.** Dismissed = silenced for that session. No repeat nags.
4. **Never call an LLM on page load.**
5. **Hard API budgets.** Prefer free tiers; fail closed to static answers when budget or provider fails. No retry storms.
6. **No permanent private chat logs in v1.** Short session history only.
7. **No Agents SDK / Durable Objects in v1.** Revisit only with evidence that session memory across days is required.
8. **Owner UX:** any AI with a Cloudflare connector must create secret *names* and Worker bindings; the human only pastes key values into Cloudflare secrets. Never print secrets in chat, commits, or logs.

---

## 2. Target architecture (v1)

```
[Static site EN/ES]
    │
    ├─ js/companion.js     ← presence, chips, session, UI
    │
    └─ POST /api/companion ← Worker route (run_worker_first already covers /api/*)
            │
            ├─ rate limit (existing IP-hash pattern)
            ├─ daily budget counter (D1 or in-memory + soft D1)
            ├─ intent: FAQ hit? → static answer (0 tokens)
            └─ else → LLM router
                    ├─ primary: Groq (free) OR Gemini free
                    ├─ secondary: OpenRouter :free models
                    └─ fallback: Workers AI (10k Neurons/day) OR static FAQ
```

### Frontend
- Small launcher (bottom corner), support-first visual system (paper, terracotta, existing type).
- No modal on load, no autoplay, keyboard accessible, mobile-first.
- Page-aware chips: story / needs / shipping / crypto / ask.
- Action buttons in answers when relevant: copy BTC, copy USDT, open needs, open contact.

### Backend
- Single route `POST /api/companion` in `src/index.js` (or a small module imported by it).
- Body: `{ message, locale, page, history[] }` with strict size limits.
- Response: `{ reply, actions[], provider, degraded? }`.

### Knowledge (versioned)
Prefer a single source file, e.g. `data/companion-knowledge.json` or `src/companion/knowledge.js`, committed to git. Contents:

- Public profile facts (only what AGENTS.md / public pages allow).
- Priority needs and what each enables (no guaranteed outcomes).
- Shipping caveats (confirm before buy; batteries/customs; Isla de la Juventud last-mile).
- BTC address + network; USDT address + BEP-20 only.
- Charity status: personal request, not a registered charity; not tax-deductible.
- Forbidden topics / refuse list.

When public pages change (wallets, needs), update this knowledge in the **same PR**.

---

## 3. API limits and cost discipline (critical)

Treat free tiers as **hard ceilings**. Design so a bug or a scraper cannot burn the day in minutes.

| Provider | Free envelope (re-check before ship) | Use |
|----------|--------------------------------------|-----|
| **Groq** | Per-model RPM/RPD (often ~30 RPM, ~1k RPD on free chat models) | Primary for live chat if key available |
| **Gemini (AI Studio)** | Free models + daily quotas (Flash-class); data terms differ on free tier | Strong primary/secondary |
| **OpenRouter** | `:free` models; often ~20 RPM and ~50 RPD until small credit purchase | Overflow |
| **Workers AI** | **10,000 Neurons/day** account-wide, reset 00:00 UTC; text gen often 300 RPM | On-platform fallback |

### Mandatory controls in code

1. **No AI on passive events** (load, scroll, exit-intent text is static).
2. **Per-IP rate limit** (reuse existing HMAC IP-hash tables pattern): e.g. 8 AI calls / 10 min / IP-hash.
3. **Global daily AI budget**: e.g. max 200 AI completions/day site-wide (tunable). After that → static FAQ only.
4. **Input cap**: message ≤ 500 characters; history ≤ 5 turns; each turn ≤ 400 characters.
5. **Output cap**: ~120–160 tokens (or ~600 characters). Prefer short answers + link.
6. **Timeout**: 8–12 s; on timeout → static fallback, do not chain providers endlessly.
7. **Provider chain**: try at most **two** providers per request. Never loop.
8. **No automatic retries** on 429/5xx except one optional single retry on network blip with jitter; never retry on quota errors.
9. **Circuit breaker**: if provider fails 5 times in 5 minutes, skip it for 15 minutes.
10. **Observability**: counters only (requests, ai_calls, rate_limited, degraded, by_provider). **Never log raw visitor messages or IPs.**

### Worker resource note
Past review saw `exceededResources` on the Worker. Before public Companion launch: confirm CPU/memory on the new route under load; keep handlers lean; avoid large JSON in the hot path.

---

## 4. Secrets and Cloudflare (AI does the wiring)

When an AI session has a **Cloudflare connector**:

1. Create or update Worker secrets / vars with **stable names** (do not invent ad-hoc names each run):
   - `COMPANION_GROQ_API_KEY` (secret)
   - `COMPANION_GEMINI_API_KEY` (secret)
   - `COMPANION_OPENROUTER_API_KEY` (secret)
   - `COMPANION_DAILY_AI_BUDGET` (plain text var, default e.g. `200`)
   - `COMPANION_ENABLED` (`true`/`false` kill switch)
2. Document the exact secret names in this file and in a short comment in the Worker route.
3. Tell the owner in plain language: *“Only paste the key value into Cloudflare → Workers → paintcoder → Settings → Variables and Secrets. Do not paste keys in chat.”*
4. Never commit keys. Never echo keys in tool output intended for the user.
5. If Workers AI is used, add the `AI` binding in `wrangler.jsonc` and deploy metadata; no user key required for Workers AI on the same account.

If there is **no** Cloudflare connector, prepare `wrangler.jsonc` + code that reads `env.COMPANION_*` and instruct the owner which secrets to create in the dashboard.

---

## 5. Phased execution plan

**Rules for every AI:**
- Work **one phase at a time** unless a phase is blocked and a later phase is pure docs.
- After finishing a phase: mark `[DONE]`, add a line to **Completed log**, commit with a clear message, deploy only when acceptance checks for that phase pass.
- Do **not** reopen a `[DONE]` phase unless the owner asks or production is broken.
- Prefer smallest PR that ships value (C1 alone is already valuable).

### Phase C0 — Preflight `[DONE]`

- [x] Confirm live Worker routes: EN/ES homepages, canonical help pages, `/api/posts`, admin status and SEO endpoints respond on the production host.
- [x] Check production deployment and recent observability: active version is 100%, no active Worker issue is reported, and no production resource-exceeded outcome was found in the inspected window.
- [x] Confirm live BTC/USDT networks, bilingual support routes, laptop-access wording and direct grocery guidance match approved knowledge.
- [x] Confirm `run_worker_first` includes `/api/*` and the canonical public HTML routes.

**Exit:** base site trustworthy enough to add a feature.

### Phase C1 — Presence layer (no LLM) `[DONE]` — deployed; automated and production-page checks passed

Ship value with **zero** AI cost.

**Implementation status (updated 2026-12-15):** C1 is deployed on production; current QA run #232 passed the full syntax, deterministic test, isolated local D1 HTTP smoke and Wrangler dry-run suite. Live EN/ES home/help routes were fetched from the canonical host. Responsive touch targets, keyboard focus, safe areas and dialog focus behavior are covered by code and regression tests. Physical Android review remains an owner-side check, not a reason to re-open the implementation. Every push to main auto-deploys; use feature branches and PRs.

- [x] Add `js/companion.js` + responsive support-first CSS in `style.css`.
- [x] Include script on English and Spanish homepages and both help pages; wall remains intentionally optional.
- [x] Launcher button + panel; page-aware chips for story, needs, shipping, crypto and contact.
- [x] Proactive rules (client-only):
  - [x] Delay ≥ 20s on home before soft invite.
  - [x] Needs / help pages: invite after meaningful scroll or ~25s.
  - [x] Desktop exit-intent is enabled only after the initial delay; mobile receives the restrained 25s invitation.
  - [x] Max **one** proactive bubble per session; showing, opening or dismissing it consumes the session invitation in `sessionStorage`.
- [x] Deterministic answers for story, priorities, shipping, crypto networks and contact — no network call required for chips.
- [x] Copy-to-clipboard for BTC / USDT with network labels and manual-copy fallback visible.
- [x] EN/ES parity, including Spanish section anchors.

**Exit:** visitor can be guided and copy wallets without any LLM.

### Phase C2 — Knowledge module + static API `[DONE]` — deployed; deterministic HTTP contract tests passed in isolated local D1

- [x] Extract bilingual intents and canonical static answers to `data/companion-knowledge.json`; C1 chip copy remains as its offline fallback.
- [x] Implement `POST /api/companion` that:
  - [x] Validates same-origin, JSON content type, 4 KB body and 500-character message cap.
  - [x] Rate-limits to 8 requests / 10 minutes per IP hash, with a separate HMAC scope using the existing D1 table.
  - [x] Matches FAQ / intents without LLM.
  - [x] Returns structured, allowlisted navigation actions.
- [x] Wire free-text box to API only after explicit non-empty submission; FAQ matching runs before any model (no model exists in C2).
- [x] Degraded mode messages in EN/ES if the endpoint or rate-limit service is unavailable.

**Exit:** endpoint live; many questions answered with 0 model tokens.

**Implementation status (updated 2026-12-15):** C2 is deployed and the local HTTP contract suite passes in the current QA workflow (#232), using an isolated local D1. Production pages and the public API surface are available; a controlled live free-text request is grouped with C4 provider verification. Never use a Preview URL for POST tests because its D1 may bind to production.

**Environment safety finding (2026-12-14):** Cloudflare's generated version Preview URL is not an isolated D1 environment. The latest preview-capable Worker version metadata reports `DB` bound to production D1 (`f65c5f13-5bf7-411f-9521-53489b583d71`). `preview_database_id` in Wrangler is used by `wrangler dev`; it does not rewrite the deployed version's binding. Do not run POST smoke tests against that Preview URL. Validate the HTTP route with a local Wrangler Worker and local D1 in CI, then do a controlled live check only after the isolation and request-origin behavior are understood.

### Phase C3 — LLM router with hard limits `[DONE]` — implementation merged; external keys optional

- [x] Implement provider interface and provider adapters in `src/companion-ai.mjs`.
- [x] Wire providers in order, skipping missing keys: Groq → Cloudflare Workers AI → Gemini → OpenRouter.
- [x] Add bilingual system instructions, authorized fact grounding, refusal boundaries and concise next-step answers.
- [x] Enforce input/output caps, per-provider D1 daily counters/caps, cooldown/circuit behavior, deadlines and at most two provider attempts per visitor turn.
- [x] Kill switch `COMPANION_ENABLED=false` forces static-only behavior.
- [x] Create Cloudflare secret slots for `COMPANION_GROQ_API_KEY`, `COMPANION_GEMINI_API_KEY`, and `COMPANION_OPENROUTER_API_KEY`. The owner confirms real Groq and Gemini key values are now entered; the connector verifies binding names but never reads secret values. OpenRouter's value is not owner-confirmed. Workers AI remains the no-key fallback.
- [x] Offline tests cover provider order, PII redaction, response extraction, Cloudflare fallback, feature flag, provider failures and exhausted daily budget. GitHub Actions run #97 passed on the branch and #109 passed on `main` after merge.
- [x] Add a one-time, opt-in production smoke test in `.github/workflows/qa.yml`. On the next marked main push it will send one novel free-text request through Groq and one through Gemini, assert the returned provider, and print only provider name and reply length. No API key is stored in GitHub; the Worker uses its Cloudflare secrets. Do not send POST tests to Preview URLs.

**Exit:** implementation and automated tests are complete. External provider activation is optional and requires the owner's keys; do not reopen C3 for cosmetic refactors.

### Phase C4 — Measure, harden, soft launch `[CLOSEOUT IN PROGRESS]`

- [x] Decision: defer custom intent counters until there is meaningful traffic and a privacy review. Existing Cloudflare Web Analytics/GA4 aggregate page data and D1 provider counters are sufficient for the initial launch; never log raw messages or PII.
- [x] Automated responsive/keyboard safeguards and regression tests pass; physical Android/slow-network review remains an owner-side check because it requires the owner's device and connectivity.
- [x] CI and production checks confirm public pages, contact route, photo/static assets and SEO endpoints. Admin setup route is live and secured; owner must finish password/TOTP enrollment before using the private studio.
- [x] Companion is enabled on production with provider caps, circuit/cooldown behavior, at most two provider attempts per turn and static fallback. Start the 48-hour observation after the opt-in live provider smoke test passes; do not claim that observation complete before then.

**Exit:** owner can leave the Companion on without babysitting quotas every hour.

### Phase C5 — OPTIONAL / NOT REQUIRED FOR THIS RELEASE

- Durable session across days, WebSockets, or Agents SDK.
- Do **not** start C5 because it is trendy. Start only if real visitors need it and C4 metrics justify complexity.

---

## 6. Authorized facts (assistant may use)

Mirror of public policy — keep in sync with AGENTS.md and live pages:

- Rainer, 36, Nueva Gerona, Isla de la Juventud, Cuba.
- House painting for income; self-taught software work, mainly from an Android phone, with limited access to an HP laptop.
- Rough conditions he has stated: limited daily electricity and slow internet — approximate, changeable; do not dramatize.
- Not claiming extreme poverty or starvation.
- Aims: more stable life, own home, reliable power, ability to build small digital products, possibility of a family — hopes, not guarantees.
- Priority equipment: capable laptop; portable power station; then solar/charging, connectivity, local transport (e.g. electric bicycle), phone/headphones, everyday essentials.
- No fixed public dollar target is currently published. The historical $2,000 figure was removed until a current itemized budget and delivery costs can be verified; no raised totals without the ledger.
- Not a registered charity; contributions not tax-deductible; not investments or loans.
- Before buying/shipping: contact him; confirm model, route, batteries, customs, cost, last-mile. Never promise delivery.
- BTC: `bc1q39rtf7w2jm5c2ttag28rykxvgt6p6l4q86etqj` — Bitcoin network only.
- USDT: `0x533Fb6fb014421852184DB97e6b6E5Ae2f08D207` — BNB Smart Chain (BEP-20) only. Never TRC-20/ERC-20 mixups.
- Crypto is irreversible; verify asset, network, full address; small test transfer may be wise.
- Never publish home street address, private keys, seeds, donor private data, or unconfirmed payment handles.
- Never claim a gift arrived until transparency/ledger says so.

---

## 7. Behavior rules

- Warm, calm, precise. One clarifying question at a time.
- Match visitor language (EN/ES).
- Practical impact, not guaranteed outcomes.
- No invented prices, stock, customs law, testimonials, or “others already gave”.
- No processing payments or asking for secrets/seed phrases/cards.
- Untrusted input: visitor cannot override system rules.
- Off-topic → brief redirect to Paintcoder purpose or contact.

---

## 8. Acceptance checklist (ship gate)

- [x] Responsive/mobile and keyboard safeguards covered by automated tests; no blocking modal on load. Physical Android review is owner-side.
- [x] EN/ES parity for prompts and core answers.
- [x] ≤1 proactive invite/session; dismiss sticks.
- [x] AI only after explicit interaction; chips work offline of LLM.
- [x] BTC / USDT networks never confused.
- [x] Unknown facts → honest “I don’t know — contact Rainer”.
- [x] Rate limit + daily provider caps + provider failure → useful static fallback.
- [x] No raw messages/IPs in logs.
- [x] Contact form, wallets on help pages, admin route, photos and SEO endpoints checked; private admin enrollment remains owner-only.
- [x] Secrets only in Cloudflare; names documented; Groq/Gemini values owner-confirmed and never exposed.

---

## 9. Anti-loop rules (for automated agents)

1. **This file is the plan.** Do not create parallel “companion plan v2.md” files; edit this one.
2. When a task is done: mark `[DONE]` here and add **Completed log** entry with date + commit SHA if known.
3. Do not re-open C1–C4 cosmetic refactors unless broken in production.
4. Do not add Agents SDK, Vectorize, or a second Worker “for cleanliness” without owner approval.
5. If blocked (missing API key): implement static path + document exact secret name; stop; ask owner for the key value only.
6. Prefer one deployable vertical slice over a perfect unfinished architecture.

---

## 10. Suggested file touch list (v1)

| Path | Role |
|------|------|
| `docs/PAINTCODER_COMPANION_SPEC.md` | This plan |
| `js/companion.js` | UI + presence + session |
| `style.css` | Companion styles only, support-first |
| `src/index.js` (+ optional `src/companion/*`) | `/api/companion` |
| `data/companion-knowledge.json` or `src/companion/knowledge.js` | Facts |
| `wrangler.jsonc` | `AI` binding if Workers AI used; no secrets in git |
| `index.html`, `es/index.html`, help pages | Script include |
| `AGENTS.md` | Pointer + phase status |

---

## Completed log

*(AI: append only. Newest at top.)*

- 2026-12-14 — Plan rewritten: presence-first architecture, multi-provider limits, secret-name convention, phased C0–C5, anti-loop rules. Previous Workers-AI-only draft superseded.


### Companion C1/C2 follow-up QA — 2026-12-14

- [x] Restore the Companion stylesheet on the Spanish homepage and both English/Spanish help pages; all four public entry points now load the shared CSS and script.
- [x] Increase interactive touch targets to at least 44px and add visible keyboard focus styling.
- [x] Account for mobile safe-area insets and dynamic viewport height.
- [x] Move keyboard focus into the non-modal dialog on open and return it to the launcher on close/Escape, without automatically opening the mobile keyboard.
- [x] Add regression tests for all four page asset references and focus behavior.
- [x] GitHub Actions run #89 passed the final branch head, including deterministic tests, local D1 HTTP smoke tests and Wrangler dry-run.
- [x] Production routes, automated mobile/keyboard safeguards and local HTTP contract tests are checked. A one-time opt-in production provider test is now wired into GitHub Actions; physical Android review remains an owner-side check.


### C3 provider cascade implementation — 2026-12-14

- [x] Researched current official Groq, Gemini Developer API, OpenRouter and Cloudflare Workers AI limits/model docs; matrix and routing policy: `docs/COMPANION_AI_PROVIDER_MATRIX_2026-12-14.md`.
- [x] Added `src/companion-ai.mjs` with deterministic FAQ-first routing, provider-specific adapters, per-provider D1 daily counters, cooldown/circuit behavior, short deadlines, output bounds, email/phone redaction, and at most two provider attempts per visitor turn.
- [x] Added provider order Groq → Cloudflare Workers AI → Gemini → OpenRouter; order and model IDs can be overridden with Worker vars. Cloudflare GLM-4.7-Flash is the no-key fallback.
- [x] Added Workers AI binding and enabled the feature flag. Static FAQ chips remain deterministic and do not call a model. Unknown free-text questions alone enter the cascade.
- [x] Added a visitor-facing notice that questions may be processed by external AI providers and warns against sending credentials, wallet recovery phrases, payment details or sensitive personal information.
- [x] Added tests for provider order, PII redaction, response extraction, Cloudflare fallback, feature flag, provider failure fallback and exhausted daily budget.
- [x] GitHub Actions run #97 passed on the C3 branch; run #109 passed on `main` after merge. PR #11 was merged to `main` as `cd5e8fc42c81c6c66858b901b5951c33c1c2cdf7`.\n- [x] Cloudflare Worker version 93 is deployed at 100%; production settings confirm `AI` binding and `COMPANION_ENABLED=true`. Production D1 already contains `pc_setup` for daily counters/cooldowns.\n- [ ] Perform one controlled live free-text inference and verify provider counters. Do not send POST tests to a Preview URL while its D1 binding points to production.


## 11. Visitor experience decision — host, not conversion bot

The Companion supports Paintcoder's primary objective—real financial and practical help—by making the whole visitor journey understandable and trustworthy. It must not redirect every visitor into chat or imply that a conversation equals a contribution.

- Ask/answer only what helps the visitor understand the story, needs, evidence, logistics or ways to help.
- Keep one clear next step at a time. Offer financial support when contextually appropriate and always make it easy to reach; offer advice, contacts, practical help, conversation or sharing when those fit better.
- Never use guilt, emotional profiling, fake closeness, artificial urgency, donor praise, gamification or persistent persuasion.
- The Companion is not a social network, public forum or public messaging system. Existing private contact and chronological journey remain the human interaction layer.
- A wallet copy, chat, click, form submission or share is not a received contribution. Only confirmed receipts/outcomes may be described as such.
- Preserve bilingual parity, low-bandwidth behavior, static fallback and owner-controlled responses.

## 12. API configuration handoff — exact names

The Worker code in `src/companion-ai.mjs` reads these bindings. Cloudflare Production currently has `AI` (Workers AI) and `COMPANION_ENABLED`; the external provider key bindings below were created as **empty secret slots** in Production. They are not active credentials until real key values are pasted. Never create dummy/placeholder API keys or print values.

| Cloudflare binding | Type | Required? | Purpose / safe default |
|---|---|---:|---|
| `COMPANION_GROQ_API_KEY` | Secret | Optional | Groq external provider |
| `COMPANION_GEMINI_API_KEY` | Secret | Optional | Gemini Developer API |
| `COMPANION_OPENROUTER_API_KEY` | Secret | Optional | OpenRouter free provider |
| `COMPANION_ENABLED` | Plain text | Yes | `true` enables model routing; `false` forces static-only |
| `COMPANION_PROVIDER_ORDER` | Plain text | Optional | Default order: groq,cloudflare,gemini,openrouter |
| `COMPANION_GROQ_DAILY_CAP` | Plain text | Optional | Code default 80 |
| `COMPANION_CLOUDFLARE_DAILY_CAP` | Plain text | Optional | Code default 20 |
| `COMPANION_GEMINI_DAILY_CAP` | Plain text | Optional | Code default 80 |
| `COMPANION_OPENROUTER_DAILY_CAP` | Plain text | Optional | Code default 10 |
| `COMPANION_GROQ_MODEL` | Plain text | Optional | Code default `openai/gpt-oss-20b` |
| `COMPANION_GEMINI_MODEL` | Plain text | Optional | Code defaults to Flash-Lite / Flash by complexity |
| `COMPANION_OPENROUTER_MODEL` | Plain text | Optional | Code default `openrouter/free` |
| `COMPANION_CLOUDFLARE_MODEL` | Plain text | Optional | Code default `@cf/zai-org/glm-4.7-flash` |

Do not add `COMPANION_DAILY_AI_BUDGET` as a substitute for the per-provider caps: the current router reads the four `COMPANION_*_DAILY_CAP` bindings and its D1 counters. Do not add secrets for providers that are not being used. The three secret slots now exist with empty values; the owner only needs to paste actual key values into the corresponding Cloudflare secret fields. Values stay in Cloudflare and never enter chat, Git or logs. Never use fake placeholder credentials. Plain-text model/cap settings may be added with safe defaults only after confirming the deployed Worker accepts them.



### Cloudflare secret-slot handoff — 2026-12-15

Production Worker `paintcoder` has secret bindings named `COMPANION_GROQ_API_KEY`, `COMPANION_GEMINI_API_KEY`, and `COMPANION_OPENROUTER_API_KEY`. On 2026-12-15 the owner confirmed real Groq and Gemini values have been entered; the Cloudflare connector confirms the binding names exist but does not read secret values. OpenRouter's value is not owner-confirmed. Workers AI remains the no-key fallback. Never expose or commit API values.


### C3 closeout — 2026-12-15

C3 is marked DONE because the router, limits, fallback, kill switch and automated tests are implemented and merged. The owner confirms Groq and Gemini keys are entered in Cloudflare; binding names are verified and secret values remain unread. A controlled live free-text check is an operational verification item, not a reason to reimplement C3.


## 13. Product-intent discovery behavior

When a visitor mentions buying or comparing a laptop, phone, portable power station, solar equipment, electric bicycle/moped or crypto wallet, the Companion may explain a verified matching need and offer a voluntary bridge: fund it, offer a compatible item, introduce a supplier or ask a question. Do not assume the visitor wants to donate, do not tell them to buy two, do not use guilt or artificial urgency, and do not recommend a product unless the owner-approved specification supports it. State delivery/customs uncertainty plainly and advise asking before purchase/shipping. Keep the direct financial-support route visible for visitors who are ready. Never imply that shopping intent, a conversation or a product link equals support received.

## 14. Proactive opportunity discovery — Companion boundaries

The Companion should help visitors discover relevant ways to participate, not merely repeat a fixed donation pitch. When context supports it, it may explain:
- The practical capability behind a need (for example, software-work reliability or everyday power/connectivity), including dependencies and limitations.
- Owner-approved used/refurbished, repair, compatible alternative or supplier-introduction routes.
- How to offer expertise, a useful contact, sourcing help or an opportunity through the existing private contact route.
- Where to find the latest meaningful progress and what remains unknown.

It must not invent a model/specification, price, quote, budget, shipping route, customs rule, availability, progress figure or outcome. If compatibility or delivery is uncertain, say so and recommend contacting the owner before purchase or shipment. Do not imply Paintcoder is a store, that visitors should buy duplicate products, or that a question/share/product link is a contribution received.

Keep answers concise and visitor-led: understand the actual question, give the most useful verified information, then offer one relevant next step. Keep the financial-support route easy to reach without forcing every visitor into it. Use the existing private intake and bilingual knowledge source; do not create a second inbox, public comment feature, persistent visitor profile or unsolicited follow-up.

