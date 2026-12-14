# Paintcoder

Paintcoder is a **personal support page and visual diary**, not a course business, painting-services storefront, or vibecoding portfolio. Its purpose is to explain Rainer's real situation in Nueva Gerona, Isla de la Juventud, Cuba; make practical needs visible; invite direct conversation; and document genuine progress and the use of support.

The editorial approach is **A + B: visual diary + documentary editorial**. Photographs and first-person stories should make the person and circumstances understandable. The site must be emotionally clear without inventing hardship, overstating outcomes, or using manipulative claims.

Public site: https://paintcoder.raybg.workers.dev

## What the site must communicate
- Rainer paints houses to earn a living and is self-teaching software development using an Android phone.
- Current owner-stated constraints: around three hours of electricity on a typical day and internet around 200 kb/s. Treat these as approximate, changeable conditions.
- Support is intended to improve the chance of stable work and everyday life, not to sell lessons or promise investment returns.
- Needs: laptop; EcoFlow-type portable power station; compatible solar panel; internet/mobile data; electric bicycle for local errands/deliveries/work; dependable phone and headphones; food, clothing, shoes and other essentials; flexible financial help.
- Laptop and portable power are the primary work-enabling needs. Confirm specifications, shipping feasibility and costs directly before anyone buys or ships equipment.
- The $2,000 first-stage target is carried forward from the previous page as an initial goal, not a supplier quote or complete verified budget. Never invent raised totals, percentages, donations, expenses, receipts, photos or outcomes.

## Plan and measurable objectives

### North-star objective
Improve Rainer's real living and working conditions in Nueva Gerona through practical in-kind support, verified financial help where a lawful and usable route exists, and wider reach. Help should be a bridge toward greater self-reliance, not a promise of income or success.

### First-stage priorities
1. A capable laptop.
2. A dependable portable power station.
3. Compatible solar charging and internet/mobile data.
4. Transport (electric bicycle), phone/headphones and everyday essentials: food, clothing and shoes.
5. Flexible support only through a verified payment route.

The public $2,000 first-stage target is carried forward from the previous site. It is an initial goal, not a supplier quote or a complete verified budget. Do not publish raised totals or percentages without ledger evidence.

### Main audiences to test
- Cuban diaspora and people with practical shipping knowledge for Cuba.
- U.S./Canadian painters, contractors and tradespeople who understand tools and work equipment.
- Independent software builders, AI-tool and open-source communities who may offer equipment, advice or amplification.
- Individual supporters and retirees reached through trusted introductions.
- Creators, journalists and community leaders as distribution partners.

These are hypotheses, not demographic facts. Change the priority based on actual qualified messages, offers and fulfilled support.

### Milestones
1. Public readiness: bilingual support-first homepages and donor guides; Forminit active; no unverified payment methods; truthful needs and $2,000 qualifier.
2. Search readiness: verify Search Console property, sitemap, canonical/hreflang and indexing; monitor real queries and impressions; no thin AI-generated pages.
3. Operational readiness: production admin setup; verify post/photo lifecycle, comment moderation, contact links, backups and both Forminit languages.
4. First practical support: confirm exact equipment and written delivery/customs costs to Nueva Gerona; publish only genuine arrivals and ledger entries.
5. Self-reliance: use better tools and connectivity to improve the chance of earning from work; never promise a particular outcome.

### Free distribution and measurement
Prioritize diaspora/logistics networks for physical goods, trade communities for tools and equipment, builder communities for technical support, and credible creators/journalists for reach. Use free Search Console, Cloudflare analytics and Forminit inbox data. Measure qualified offers, item arrivals, verified support and actual search impressions—not page views alone.

See docs/STRATEGY.md and docs/SEO_GEO_DONOR_RESEARCH.md for the full plan and evidence.

## Stack
- Cloudflare Workers Static Assets and a small Worker API.
- Cloudflare D1 for posts, compressed photos, comments and contact settings.
- Plain HTML, CSS and vanilla JavaScript; no framework, external web fonts, paid services or card-required services.
- Preserve existing Forminit contact form ID `ujh1gi1e8xa`, SDK, handler and field names.

## Publish from Android
Open `/admin/`: enter the private one-time setup key on first use and create a password of at least 24 characters; write English and Spanish stories; select up to four real photos; publish or save draft; moderate comments; configure WhatsApp, Telegram and email. Normal publishing needs no GitHub token or manual repository edit.

## Content and photo rules
- Use owner-supplied authentic photographs only. Never generate or source stock imagery to depict Rainer, his home, work, living conditions, gifts or supporters.
- Every photo needs accurate alt text, a short caption describing what is visibly shown, and a first-person story only when the owner supplied enough context.
- Never infer date, location, identity, hardship, purchase, recipient or event from an image alone. Ask for missing context.
- Avoid making painting or software instruction the product. Those activities are parts of real life and evidence of effort, not courses being sold.
- Mobile layout: one column for need cards and story cards; consistent image ratios; even spacing; no oversized featured card that looks lopsided with one or two posts.
- English primary; Spanish must contain equivalent information and calls to action.

## Connected services and current baseline
- GitHub is connected for repository work; Cloudflare Workers Builds/Preview and both D1 databases are connected.
- Forminit form `ujh1gi1e8xa` is active; its 30-day health check returned no errors/warnings. One test-like `Hola` submission from the Preview URL exists; do not count it as a donor lead.
- Google Search Console property `https://paintcoder.raybg.workers.dev/` is connected, but the last 28 days returned zero query/page rows and zero sitemap rows. This does not prove the site is unindexed; verify property, sitemap and URL indexing.
- Resend has a verified `bvelt.app` domain only; do not use it as Paintcoder's sender domain.

## Data and privacy
- Production D1: `paintcoder-content`; Preview D1: `paintcoder-content-preview`.
- Photos are stored in D1, not R2. Each compressed image must stay below 1.8 MB.
- Public comments are moderated; visitor emails are not collected in comments.
- Admin sessions use signed HttpOnly cookies. Setup key is deleted after setup; only salted password hash and server-side HMAC keys remain in private D1.
- Forminit messages remain private and are not copied into public posts.

## Pages
- `/` and `/es/`: support-first bilingual homepage and personal story.
- `/ways-to-help.html` and `/es/como-ayudar.html`: bilingual donor guide covering direct purchases, shipping to the Isle of Youth, payment limitations and donor FAQs.
- `/log.html` and `/es/transparencia.html`: bilingual transparency ledger; `/js/ledger.js` loads verified entries from `/data/ledger.json`.
- `/wall.html`: visual updates archive.
- `/log.html`: transparency record.
- `/admin/`: private publishing and moderation.
- `/support.html` and `/es/apoyar.html`: retained legacy pages; their amounts/payment wording are not canonical without owner review.

## Development and release safety
Read `AGENTS.md`, `docs/EDITORIAL_MISSION.md`, `docs/PHOTO_STORY_NOTES.md`, `docs/STRATEGY.md`, `docs/SEO_GEO_DONOR_RESEARCH.md`, and `docs/PAINTCODER_BLOG_REDESIGN.md` before changes. Never deploy a feature branch to production. Use the dedicated Cloudflare Preview environment and its separate D1 database. Verify Android layout, photo upload, comments, contact settings and Forminit delivery before release. The owner explicitly authorized the final production release for this support-first version on 2026-12-14. This is not blanket authorization for future unrelated releases. Merge/deploy only after the current QA gates pass and the production target is confirmed.
## Current handoff status — 2026-12-14
- Active correction branch: `fix/paintcoder-support-first`.
- Draft PR #4: https://github.com/rayleblanc/paintcoder/pull/4 (targets `fix/forminit-contact`).
- PR #2 (`fix/forminit-contact` into `main`) is still open and remains a prerequisite. PR #3 was merged into `fix/forminit-contact`, not into `main`.
- Stable Preview URL: https://fix-paintcoder-support-first-paintcoder.raybg.workers.dev (uses the separate Preview D1 database).
- Latest application-code commit `8d5f3c4e3fcce62e1853dd8955ee1cfeaaa552ef` completed a successful `npx wrangler preview` build. The later commit `3dcda23cde05ad46dbc9bf4d7a1fd3ea767148ee` only updated photo privacy documentation; no app code changed after the successful build.
- Preview D1 contains three published stories and two uploaded photos with bilingual alt text/captions and story copy. Production D1 currently contains only the initial seed story and no photo records. Do not copy Preview content/photos to Production without explicit approval.
- Production remains on known-good Worker version `bcd3c789-a001-445a-8f5c-462bc70f541d` at 100% traffic. No production deployment or merge was performed for this correction.
- Human Android visual QA, first-run admin/API smoke tests, comment moderation, contact-link tests and Forminit EN/ES delivery tests remain pending.


## Current support/payment and logistics update (2026-12-14)
- Keep cryptocurrency as a first-class support option. Wallet address and exact network are shared privately after the donor says which asset/network they intend to use; never invent or hardcode a wallet address.
- Keep Zelle, Cash App, other payment apps and remittance agencies open for private discussion. Do not claim every service can send directly to Cuba; confirm the current receiving route before asking anyone to send.
- The donor guide now covers the direct Miami–Isla de la Juventud air-cargo route advertised by Cubamax. Reports describe a weekly corridor launched 2026-07-08 involving IBC Airways, Aerovaradero, Cubamax and ServiEntrega. The next schedule, item acceptance, battery restrictions, customs, insurance, rates and home-delivery details must be reconfirmed with Cubamax.
- Current vendor research: Ogbesa listings include EcoFlow River 2 and Delta 3 Classic with home delivery listed for Isla de la Juventud; Cuballama lists EcoFlow/panel products but requires destination selection/confirmation; Cubamax advertises a December 2026 Isle offer; ITG and Fast AM require item-specific checks. HolaCuba's listed EcoFlow Delta 2 excludes Isla de la Juventud.
- The personal story now states the user's age (36), aspirations for a home, reliable electricity, a small business/apps and a family, and explicitly avoids claims of extreme poverty or starvation. Keep this candid tone; no tragedy framing, courses, painting services or vibecoder branding.
- Two user photos exist only in Preview D1, not Production. Photo 1 is a worksite selfie with an identifiable third-party worker and visible @YADIEL HERNANDEZ tag: do not publish until that person consents or is blurred and the tag removed. Photo 2 is a Google AI Studio / LocalFlow AI screenshot with browser URL, code/editor content and a Naples, Florida business dashboard: crop/redact the browser URL and editor; confirm any dashboard data is synthetic or safe before publishing. Draft story captions are in docs/SEO_GEO_DONOR_RESEARCH.md.
- Google Search Console Paintcoder property returned zero Search Analytics rows for last 28 days. This is not proof of no indexing; continue checking sitemap submission and URL indexing. Social publishing accounts are not connected through Windsor.ai except Bvelt Google Business Profiles; do not publish Paintcoder content to Bvelt profiles.
