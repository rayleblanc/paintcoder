# Companion implementation progress — historical snapshot (2026-12-14)

> This is a historical handoff snapshot. Its original “Next (strict order)” section is superseded. For current phases and status, use `docs/PAINTCODER_COMPANION_SPEC.md`.

## Status snapshot

| Item | GitHub `main` | Live workers.dev | Notes |
|------|---------------|------------------|-------|
| `js/companion.js` (C1+ + API client) | This session | After deploy | Free-text tries `/api/companion` then local |
| `assets/companion.css` | Yes | Yes (file live) | Presence UI |
| HTML wiring (CSS + script + secondary CTA) | This session | After deploy | home, help, wall, log EN/ES |
| `POST /api/companion` static (C2) | This session | After deploy | 0 tokens, intent match |
| `data/companion-knowledge.json` v2 | Yes | n/a | faq_intents |

## Done this continuation

### HTML wiring (was the missing piece)
- Linked `/assets/companion.css` on all main pages.
- Injected `/js/companion.js` on home, help, wall, log (EN/ES).
- Secondary hero CTA: "Ways to help" / "Cómo ayudar".

### C2 — Static FAQ API
- Added `companionStatic` + intent matcher in `src/index.js`.
- Route: `POST /api/companion` (also OPTIONS).
- Rate-limit soft (20 / 10 min); fails open to static if rate table missing.
- Returns `{ reply, intent, actions[], provider: "static" }`.
- Frontend free-text calls API first; falls back to local chips/keywords.

### Copy / UX (already in repo)
- Agency-preserving EN/ES phrases, one proactive max, dismissible.
- `nomatch` answer pushes to contact form.

## Next (strict order)

1. **Deploy Worker** `paintcoder` (code + assets) preserving D1 + `run_worker_first`.
2. Live QA mobile: Guide button visible, chips, copy wallets, free-text → API, no console errors.
3. Mark **C1 [DONE live]** and **C2 [DONE live]** in SPEC Completed log.
4. Only then C3 (LLM router + secret names + budgets).

## Handoff rules
- Do not re-implement C1 or C2 features.
- Secrets: create *names* via Cloudflare connector; human pastes values only.
- Never invent hardship, amounts received, or charity status.

## Design guardrails
- Paper + terracotta only. No red urgency.
- One soft proactive prompt per session.
- Concrete next steps > vague donate CTAs.


## Superseding status — 2026-12-15

- C1/C2/C3 code exists on main; C1/C2 live mobile/keyboard verification and one controlled production inference still need explicit verification. Do not infer completion from code presence.
- C3 provider router and budget tests are implemented; external provider secret values remain private and successful live inference/provider identity has not been confirmed in this record.
- PR #51 shipped the bilingual electricity/internet/mobile-data reply explanation and deterministic response-delay intent. QA passed; Cloudflare Worker v191 is live at 100% traffic.
- C6–C10 remain open; see the canonical Companion spec for the audit baseline and next steps.
