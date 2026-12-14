# AGENTS.md — read this first

Context for any AI agent (Claude, Gemini/AI Studio, ChatGPT, Codex, etc.) that continues this project. Update this file whenever a decision changes.

## What this is
Paintcoder is a static, ultra-light fundraising + build-log site for **Rainer** (36, house painter and self-taught "vibecoder", Nueva Gerona, Isla de la Juventud, Cuba). He works primarily from an Android phone, has ~3 hours of electricity a day and about 200 kb/s usable internet connection.

## Objective
Get him out of survival mode through shipped items first, money second.
- **Most wanted (in-kind): a laptop and a portable power station (EcoFlow type).** Also: phone, solar panel, headphones, e-bike (delivery jobs), food, clothes, shoes.
- Money stages: $600 (laptop + power), $2,000 (take-off: internet and essential starter resources), $5,000 (runway to build and sell software full time, possibly leave Cuba). Once stable he wants to help someone in his situation.
- Starlink is deliberately NOT on the public page: it is not authorized in Cuba and listing it publicly could put him at risk. Handle privately if ever.

## Decisions by Rainer (2026-12-13) — keep these
1. **Language**: English is primary, Spanish secondary.
2. **Primary audience: ordinary U.S. citizens**, plus a long shot at a retiree, a wealthy person or a creator who amplifies the story (the page has a "fund a whole stage" card for that). His reasoning: Americans have more disposable income and fewer relatives to support; Cubans abroad mostly give to their own families, via sad videos, or by following an influencer. The Cuban diaspora stays as a secondary audience (it is still the best at shipping items to Cuba).
   - Honest caveat for agents: nationality is not what moves donations, reach is. Every successful appeal here depends on a story reaching people (video, a creator, a journalist). Treat "Americans first" as an assumption to test, and revisit it with real data from the ledger and messages.
3. **In-kind first.** He believes laptop/EcoFlow gifts will work better than money. Money is still welcome.
4. **Payment status**: crypto addresses are not displayed while being verified. Any Zelle details, if available, are shared privately through a U.S. contact; never imply a method is available until confirmed.
5. **Shipping logistics**: Rainer explains them personally to each sender. The site does not publish a delivery address.
6. **Contact**: bilingual Forminit form (Form ID `ujh1gi1e8xa`). It sends directly from the browser using the official SDK; no API key or Worker proxy is needed. The code is wired, but delivery is not verified until an English and Spanish test appear in the inbox. See docs/CONTACT_SETUP.md. No LLM chatbot.
7. **Wall**: photos and posts published from `/admin/` on his phone, shown on `/wall.html` and as "Latest" on the home pages.

## Hard constraints (do not break)
1. **Weight**: public pages under ~40 KB, no frameworks, no web fonts, no advertising trackers or marketing pixels. Cloudflare Web Analytics is the only optional first-party measurement beacon; no external chat widgets. Cloudflare Worker static assets at https://paintcoder.raybg.workers.dev. `wrangler.jsonc` defines the assets-only deployment and `.assetsignore` excludes internal docs.
2. **Static + JSON**: content that changes lives in `data/*.json` (`site.json`, `wall.json`, `ledger.json`) and is rendered by `js/site.js`. No backend.
3. **Editable from an Android phone** (the `/admin/` panel or GitHub web editor/app).
4. **Bilingual**: English primary (`/`), Spanish `/es/`. Keep them in sync. `wall.html`, `log.html` are bilingual.
5. **Honesty rule**: never invent facts, numbers, testimonials, supporters, progress, deadlines or urgency. Everything on the page must be true. Only edit amounts, supporters and logs from real data.
6. **Privacy**: never publish his street address, phone number or surname. Do not publish a contact address or handle unless the owner explicitly supplies and approves it. Photos are re-encoded in the browser (EXIF/GPS removed).
7. When asked to change code, return the full modified files, not prompts for another AI.
8. **Commitments the page makes** (keep them true): he answers every message himself; every donation, gift and expense is logged; he posts photos of work and purchases.

## Files
- docs/CONTACT_SETUP.md — Forminit form ID, field mapping, inbox workflow and live-test steps.
- `index.html`, `es/index.html` — main pages (hero, live progress, most wanted, story, goals, how to help, contact, latest wall posts, proof, FAQ, JSON-LD).
- `wall.html` — all posts (bilingual). `log.html` — ledger (received/spent).
- `data/site.json`, `data/wall.json`, `data/ledger.json` — live content (also machine-readable for AI crawlers).
- `js/site.js` — renders progress, wall and ledger from the JSON files. `js/admin.js` + `admin/index.html` — phone control panel (noindex, CSP in `_headers`).
- `style.css`, `robots.txt` (AI crawlers allowed), `sitemap.xml`, `llms.txt`, `_headers`, `404.html`.
- `assets/` — `me.jpg`, `og.png` (1200x630), `qr-bep20.png`, `qr-trc20.png`, `qr-btc.png`; `assets/wall/` holds uploaded post photos. Missing images hide themselves.
- `docs/STRATEGY.md` — distribution plan, psychology, post drafts, metrics.

## Placeholders to replace before launch
No Forminit API key is required. The form ID is public configuration; test delivery before claiming the contact flow is live. Cryptocurrency addresses are intentionally not displayed while they are unverified. If the final domain is not `https://paintcoder.raybg.workers.dev`, find/replace that string everywhere. `REPO` in `js/admin.js` must match the GitHub repo.

## Day-to-day updates
Use `/admin/` on the phone: new post (text EN/ES + up to 4 photos, resized and re-encoded on the phone), progress (raised, goal, supporters), ledger entries. Each save is a commit to the configured branch. Do not claim it is live until the GitHub-to-Cloudflare deployment path has been verified.

## Risks to keep in mind
- Zelle: accounts that receive many third-party payments can get flagged or frozen. Use a trusted contact, keep records, and tell donors it goes through a contact.
- Customs: shipped items may be limited or taxed; the sender should check current rules.
- Crypto: non-custodial wallet, test with a small amount, never share seed phrases.
- Admin token: a GitHub token with write access to this repo lives in the phone's browser storage. If the phone is lost, revoke it in GitHub settings.

## SEO / GEO already implemented
Title/description/canonical/hreflang, Open Graph + Twitter card, JSON-LD (WebSite, Person, WebPage, FAQPage), FAQ in plain HTML, `llms.txt`, AI crawlers allowed, sitemap with hreflang, JSON data endpoints, tiny page weight.

## Backlog ideas (only if they respect the constraints)
- Static prerendered wall (build step) so AI crawlers read posts without JavaScript.
- Atom feed from `wall.json`.
- A "Bvelt build log" page with real screenshots.
- Thank-you wall with supporters' consent.


## Cloudflare deployment safety

- The production Worker Build trigger runs `npx wrangler deploy` and is configured for `main`. Do not call the production manual-build endpoint with a feature branch: it can deploy that branch to the live Worker even when the trigger's push filter only includes `main`.
- Feature branches and pull requests must use the dedicated preview trigger, whose deploy command is `npx wrangler preview`. Verify the active production deployment after any Cloudflare build action.
- A preview build is not proof of production deployment or Forminit end-to-end delivery. Do not merge or deploy the contact-form change until a real test submission is visible in the Forminit inbox.
