# Companion implementation progress — 2026-12-14

## Done in this session

### C1 — Presence layer (partial → largely complete)
- Added `js/companion.js`: floating guide, EN/ES, chips (story / needs / crypto / contact), local keyword routing for free-text, copy BTC/USDT, session dismiss, delayed proactive + scroll + desktop exit-intent (max one soft prompt).
- Added Companion CSS in `style.css` (support-first tones).
- Injected script on: `index.html`, `es/index.html`, `ways-to-help.html`, `es/como-ayudar.html`, `wall.html`, `log.html`, `es/transparencia.html`.
- Knowledge seed: `data/companion-knowledge.json`.
- Hero CTAs: secondary “Ways to help” / “Cómo ayudar” buttons for clearer path without guilt copy.
- Primary button slightly stronger shadow for attention (still documentary palette).

### Not done yet
- **Deploy to Cloudflare production** (Worker assets upload) — GitHub alone does not update the live site.
- C2: `POST /api/companion` static FAQ endpoint in Worker.
- C3: multi-provider LLM router + secrets.
- Visual QA on real mobile device after deploy.

## Handoff for next AI
1. Verify `js/companion.js` loads on production after deploy.
2. Complete Cloudflare assets deploy for changed HTML/CSS/JS.
3. Continue C2/C3 only after C1 is live and stable.
4. Mark phases in `docs/PAINTCODER_COMPANION_SPEC.md` when verified on production.

## Design notes (psychological, non-manipulative)
- Kept paper/terracotta system: warmth + trust; avoided red urgency or dark patterns.
- One proactive message max; dismissible; no auto-open chat.
- Concrete next steps (copy wallet, needs, contact) over vague “donate now”.
