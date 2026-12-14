# Companion implementation progress — 2026-12-14

## Done this session (continued)

### C1+ polish (presence layer improvements)
- Refined **copy** (EN/ES): more specific, agency-preserving, zero pity language. Proactive messages feel like a helpful host, not a sales prompt.
- Visual/UX upgrades in `assets/companion.css`:
  - Soft one-time attention pulse on launcher (respects `prefers-reduced-motion`).
  - Clearer active chip state, better panel hierarchy, improved mobile sizing.
  - Stronger but still documentary primary button shadow; secondary CTA remains calm.
- `js/companion.js` rewritten for clarity + robustness: active chip, Escape to close, better free-text keyword routing, noMatch fallback.
- `data/companion-knowledge.json` → v2 (faq_intents + rules expanded).
- Linked `/assets/companion.css` on all main pages (home, help, wall, log — EN/ES).

### Still required for full live C1
- **Cloudflare Worker assets deploy** so the improved JS/CSS/HTML reach production (GitHub push alone is not enough if assets are served from Worker).
- Visual QA on real mobile (Android) after deploy.

### Not started / next
- **C2**: `POST /api/companion` static FAQ endpoint in Worker (rate-limit + intent match from knowledge, 0 tokens).
- **C3**: multi-provider LLM router + secret names + hard budgets.
- Full production acceptance checklist in SPEC.

## Design decisions (psychological, non-manipulative)
- Palette stays paper + terracotta: warmth + trust. No red urgency, no countdown, no dark patterns.
- One proactive message max per session; fully dismissible; no auto-open chat.
- Concrete next steps (copy wallet, see needs, contact) over vague “donate now”.
- Phrases emphasize *agency* (“at your pace”, “what would actually help”) and *specificity* (networks, confirmation before purchase).

## Handoff for next AI
1. Ensure HTML on main has companion.css + companion.js (done in this pass).
2. Deploy Worker assets (or `wrangler deploy`) preserving bindings and `run_worker_first`.
3. Verify Guide button + chips + proactive soft prompt on live `/` and `/es/`.
4. Mark C1 `[DONE live]` in `docs/PAINTCODER_COMPANION_SPEC.md` only after production check.
5. Then implement C2 static `/api/companion` (see SPEC §5 Phase C2). Do **not** open C3 until C2 is stable.
6. Never re-implement C1 features already marked done.

## Files touched this pass
- `js/companion.js` (rewrite)
- `assets/companion.css` (rewrite)
- `data/companion-knowledge.json` (v2)
- HTML pages: companion.css link added
- `docs/COMPANION_PROGRESS_2026-12-14.md` (this file)
