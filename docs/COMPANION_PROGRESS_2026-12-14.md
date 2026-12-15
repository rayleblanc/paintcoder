# Companion implementation progress — historical snapshot (2026-12-14)

> This is a historical handoff snapshot. Its original “Next (strict order)” section is superseded. For current phases and status, use `docs/PAINTCODER_COMPANION_SPEC.md`.

## Status snapshot

| Item | GitHub `main` | Live workers.dev | Notes |
|------|---------------|------------------|-------|
| `js/companion.js` (C1+ + API client) | Yes | Yes | Free-text tries `/api/companion` then local |
| `assets/companion.css` | Yes | Yes | Presence UI |
| HTML wiring (CSS + script + secondary CTA) | Yes | Yes | home, help, wall, log EN/ES |
| `POST /api/companion` static (C2) | Yes | Yes | Intent match + structured actions |
| `data/companion-knowledge.json` | Yes | Yes | Facts seed |

## Historical work (2026-12-14)

### HTML wiring
- Linked `/assets/companion.css` on main pages.
- Injected `/js/companion.js` on home, help, wall, log (EN/ES).
- Secondary hero CTA: "Ways to help" / "Cómo ayudar".

### C2 — Static FAQ API
- `POST /api/companion` with rate-limit, intent match, structured actions.
- Frontend free-text calls API first; falls back to local chips/keywords.

### Copy / UX
- Agency-preserving EN/ES phrases, one proactive max, dismissible.
- `nomatch` answer pushes to contact form.

## Handoff rules
- Do not re-implement C1 or C2 features.
- Secrets: create *names* via Cloudflare connector; human pastes values only.
- Never invent hardship, amounts received, or charity status.

## Design guardrails
- Paper + terracotta only. No red urgency.
- One soft proactive prompt per session.
- Concrete next steps > vague donate CTAs.

## Closed — 2026-12-15 production smoke (authoritative for this file)
- C0 `[DONE]`, C1 `[DONE live]`, C2 `[DONE live]`, C3 `[DONE]` in `docs/PAINTCODER_COMPANION_SPEC.md`.
- Live Companion assets + `/api/companion` intents verified with Origin header on production.
- C6–C10 first implementation slice already production-released earlier 2026-12-15 (evidence/outcomes migration + owner panel + opportunity intake).
- 55/55 local tests passed.
- Do not reopen C0–C3 or the C6–C10 first slice. Remaining work is operational acquisition (Search Console, real contacts, confirmed support), not Companion reimplementation.
