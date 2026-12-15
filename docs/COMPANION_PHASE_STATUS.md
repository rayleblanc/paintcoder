# Companion phase status — 2026-12-15

> Canonical phase closeout for C0–C3 and the C6–C10 first slice.
> Edit `docs/PAINTCODER_COMPANION_SPEC.md` only for behavioral rules; use this file for **done vs open** to prevent reopen loops.

| Phase | Status | Evidence |
|-------|--------|----------|
| C0 Preflight | **DONE** | Production Worker healthy; public routes 200 |
| C1 Presence layer | **DONE live** | companion.js/css on EN/ES home; secondary CTA live |
| C2 Static API | **DONE live** | `POST /api/companion` returns intents with Origin |
| C3 LLM router | **DONE** | Implementation + tests; external keys optional |
| C4 Measure / soft launch | Open (ops) | Counters, mobile keyboard QA notes, 48h watch — not a reimplementation |
| C5 Advanced session | Deferred | Only if evidence demands |
| C6–C10 first slice | **Production released** | Migration 0004, evidence/outcomes, opportunity intake — do not rebuild |

## Production smoke — 2026-12-15
- Host: `https://paintcoder.raybg.workers.dev`
- Cloudflare version at check: `5e86a180-2b53-40f3-b188-b09bbbb6f3e9` @ 100%
- Bindings: ASSETS, D1 `paintcoder-content`, Workers AI
- Routes 200: `/`, `/es/`, `/ways-to-help`, `/es/como-ayudar`, `/wall`, `/log`, sitemap, robots, companion assets, knowledge JSON
- API smoke (Origin required): needs, crypto, contact/response-time, opportunity → `ok`, structured actions
- Local tests: `node --test tests/*.test.mjs` → 55 passed, 0 failed

## Do not reopen
C0–C3 and the C6–C10 first implementation slice. Gmail QA failures on branch `fix/accurate-equipment-and-modern-story-ux-20261215` are not on `main` and do not block production.

## Still open (operational, not Companion rebuild)
1. Search Console property / sitemap indexing verification
2. One small problem-led discovery content test
3. Measure real contacts and confirmed support separately from traffic
4. Optional C4 counters/observability polish
