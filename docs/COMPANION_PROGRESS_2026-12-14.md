# Companion implementation progress — 2026-12-14

## Status snapshot (read this first)

| Item | On GitHub `main` | On live workers.dev | Notes |
|------|------------------|---------------------|-------|
| `js/companion.js` | Yes | No until deploy | Real C1 widget code |
| `assets/companion.css` | Yes | No until deploy | Widget styles + secondary button |
| `data/companion-knowledge.json` | Yes | n/a static | Facts seed |
| HTML script tags / hero CTA | **Local only / partial** | No | `index.html` on GitHub may still lack companion script + secondary CTA |
| Cloudflare Worker deploy | — | Not done this session | Required for visitors to see anything |

## Done

- Designed and implemented **C1 presence layer** (zero LLM): floating Guide/Guía, chips, copy BTC/USDT, proactive soft prompts (delay/scroll/exit-intent, once per session).
- Psychological UX: documentary paper/terracotta kept; no guilt dark patterns; concrete next steps.
- Hero path: secondary “Ways to help” button (local).
- Progress + plan docs: `docs/PAINTCODER_COMPANION_SPEC.md`, this file.

## Next AI must do (in order)

1. **Wire HTML on GitHub** for at least EN/ES home + ways-to-help:
   - `<link rel="stylesheet" href="/assets/companion.css">` after style.css
   - `<script src="/js/companion.js" defer></script>` before beacon
   - Hero secondary button to `/ways-to-help` and `/es/como-ayudar`
2. **Deploy Worker assets to Cloudflare production** (`paintcoder`), preserving D1 binding and `run_worker_first`.
3. Verify live: Guide button visible, chips work, wallets copy, no console errors on mobile.
4. Only then mark C1 fully live in the Companion spec Completed log.
5. C2/C3 (API + LLM) after C1 is live.

## Local path with full working tree

If available: `/tmp/paintcoder` on the agent machine that built C1 (may not persist).

## Design decisions

- Warm paper + terracotta = trust; stronger primary button shadow only slightly.
- No auto-open chat; dismissible proactive bubble.
- Free-text is keyword routing only until C3.
