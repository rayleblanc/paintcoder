# Paintcoder

> **Start here:** read [`AGENTS.md`](AGENTS.md) before any work. It is the canonical mission, decision log, connector status and ordered continuation plan for any AI/developer taking over. This README is only the project overview; do not treat older handoff notes below as more authoritative than the current AGENTS.md.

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
- Primary: financially comfortable, help-oriented people in the United States and Canada, including individual donors, philanthropically minded supporters, retirees, NGO staff/volunteers, technology professionals and business owners.
- Secondary: people in Spain and wider Europe with practical Cuba-shipping knowledge, equipment access or interest in helping.
- Cuban supporters, diaspora, relatives and friends remain welcome; do not exclude them, but do not assume they are the primary acquisition audience.
- Tradespeople, software builders, creators and community leaders are useful interest-based communities and distribution partners.
- These are hypotheses to validate through qualified conversations and actual support, not demographic facts or permission to profile private wealth.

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
## Current handoff status — 2026-12-14 (supersedes earlier handoff notes)
- Default branch: `main`. Pull request #4 (support-first release) is merged. PR #2 was closed as superseded; PR #3 is merged into its earlier stacked branch. No Paintcoder pull request is currently open.
- The merged support-first release is deployed to Cloudflare Worker `paintcoder`: deployment `f997d88a-06eb-41b7-a372-10d6c38a44f0`, version `61bbeab7-b062-47c1-b76e-c0320969a1d2`, 100% traffic, created 2026-12-14 05:34 UTC.
- Subsequent copy/research corrections are committed to `main` after that deployment. They are **not confirmed live yet**. Run the Preview build and QA before any next production deployment.
- Production D1 `paintcoder-content` currently has one seed post and zero photo rows. Preview D1 `paintcoder-content-preview` has three posts and two user-uploaded photos. Do not copy Preview photos to Production as-is.
- Preview photo 1 is a worksite selfie with another identifiable worker and visible `@YADIEL HERNANDEZ` tag. Get consent or blur/crop the worker and remove the tag first.
- Preview photo 2 is a Google AI Studio / LocalFlow AI screenshot showing browser URL, code/editor content and a Naples, Florida dashboard. Crop/redact URL and editor; verify visible business data is safe before publication.
- The captions already stored in Preview D1 describe both as authentic work-in-progress glimpses, not proof of income or a finished product. Detailed redaction guidance is in `docs/SEO_GEO_DONOR_RESEARCH.md`.
- Forminit form `ujh1gi1e8xa` remains active and unchanged. Current inbox has one test-like Preview submission (`Hola`, tagged from ChatGPT); do not treat it as a genuine supporter lead. The 30-day check showed no delivery errors/warnings.
- Windsor.ai social connection state was rechecked 2026-12-14: Facebook Page `Things I Think` and YouTube account `rainerblanco405@gmail.com` are connected. Google Business Profile accounts belong to Bvelt; never publish Paintcoder content there. Instagram, LinkedIn Organic, Threads and TikTok had no connected Paintcoder accounts in that check. See `AGENTS.md` for exact available actions and approval rules.
- Search Console property `https://paintcoder.raybg.workers.dev/` is connected but returned zero query/page rows and zero sitemap rows for the checked 28-day window. The free plan serves cached data and does not allow on-demand refresh. Zero returned rows do not prove the site is not indexed.
- GA4 connections are for Bvelt/LocalFlowPro and another property; no Paintcoder GA4 property is connected.
- Resend has only `bvelt.app` verified. Do not send Paintcoder mail using a Bvelt sender identity. Gmail and Forminit can be used to handle individual messages after the person contacts Rainer.
- The site now keeps USDT or USDC via MetaMask or SafePal; confirm the exact network privately as a private-on-request option, alongside Zelle, Cash App and remittance methods to discuss individually. No wallet address, Zelle handle, Cash App tag or third-party account has been supplied for public display. Never invent one.
- The bilingual donor guide links Cubamax, DimeCuba, Cuballama, Fast AM, ITG and Ogbesa. Fast AM lists an Infinity EB 400 e-bike ($869.99) and 220 W solar panel ($234.99 before shipping), but does not confirm Nueva Gerona. Ogbesa lists an ORIS MAXX+ electric bike ($1,549) and a River 2 + 45 W solar kit ($400 sea / $420 air), with Isla home delivery in its coverage table. Cuballama also offers mobile data top-ups and food combos; confirm the exact phone/account and Isla delivery. Cubamax advertises direct air-cargo flights to Isla de la Juventud. This is cargo, not a passenger flight. Published flight aggregators also show Cubana de Aviación HAV–GER passenger service, but schedules and operations are unstable; reconfirm before planning around it.
- Current first-stage target remains $2,000, not a complete cost estimate. Broader personal goals include better housing, reliable electricity, tools for a small business/apps and the possibility of a family. Do not claim extreme poverty, starvation or imminent danger.
- The public site is a personal support request, not a registered charity. Do not promise income, repayment or guaranteed outcomes.

## Current release gates
1. Preview-build the current `main` copy corrections and run syntax/HTML/JSON-LD/link checks.
2. Test public pages and dynamic article pages in an actual browser at Android widths.
3. Test admin setup/login, photo upload, post lifecycle, comments moderation and contact-link settings against Preview D1.
4. Run English and Spanish Forminit end-to-end tests and confirm inbox delivery.
5. Redact/consent-check both Preview photos before moving either to Production.
6. Check production D1 backups and current sitemap/indexing before the next release.
7. Deploy only after the above gates pass; confirm the new Worker version and D1 binding after deployment.



## Distribution connectors and live release state
- PR #4 is merged into `main`; PR #2 is closed; no open PRs were found. Latest successful production Workers Build is commit `2f24515f77bfca7344c885864ada9d8648c3204c`; Production Worker version `12613d72-a7b0-4a5f-b937-bab907616fac` receives 100% traffic.
- **Superseded by the live connector check on 2026-12-14:** Facebook Page `Things I Think` and YouTube account `rainerblanco405@gmail.com` are connected. Do not repeat the earlier claim that no personal social accounts are connected. The Bvelt Google Business Profiles remain off-limits for Paintcoder. See `AGENTS.md` for the current connector state.
- Once an appropriate account is connected, ChatGPT can publish directly through Windsor.ai after the owner approves the exact caption/media/target. Canva can create editable campaign assets; it does not publish to social accounts itself.
- Gmail can be used for approved one-to-one outreach. Resend's only verified domain is `bvelt.app`; do not use it as Paintcoder sender identity. No Paintcoder GA4 property is connected. Search Console currently returns zero query/page and sitemap rows in its 30-day available history.

- Ogbesa also lists complete solar bundles delivered to the Isle: River 2 + 45 W panel ($400), Delta 3 Classic + 110 W panel ($899), and Delta 3 Classic + 220 W panel ($1,160). These are seller-listed prices; reconfirm before purchase.
- Metricool's official ChatGPT connector was suggested on 2026-12-14 but is not connected yet. Its Free plan currently allows 1 brand, 20 published posts/month, 30 days of analytics and no credit card; LinkedIn and X are excluded. Use it as the zero-cost social scheduler once the user connects it. ChatGPT setup is documented on the web; Android-specific setup is not documented, so mobile availability must be verified rather than assumed.


## Shipping options and search strategy (2026-12-14)
- The help page compares agencies by sender origin, not just the Miami–Isle direct flight. It includes routes from the United States, Canada, Spain and wider Europe, with direct-to-Isle and Havana/onward-delivery options.
- Agency directory includes Crowley Cuba Express, Cubamia Express, Cubamax, Cuballama, DimeCuba (conflicting Isle coverage: do not claim availability until written confirmation), Ogbesa, Cuban Cargo, CargoFlows, Mercado Hogar, CubaAtlas, Cubakilos, Directo a Cuba, Cuba Envío, LIVERE CARIBE and Paketea.
- Never treat an agency marketing page as a guarantee. Ask for written quote naming Nueva Gerona, Isla de la Juventud, exact item/model, weight/dimensions, battery capacity in Wh, air/sea route, customs, insurance, last-mile delivery and total price. If it goes through Havana, ask who performs the onward leg and whether it costs extra.
- Some product routes differ from parcel routes: Directo a Cuba states power stations above 100 Wh are not accepted by air (sea only); Cubamia Express says its express service does not serve the Isle; DimeCuba's main shipping page says Isle excluded despite a separate article saying otherwise. Preserve these caveats.
- Search terms are intent hypotheses, not verified monthly search volumes. GSC currently returns zero Search Analytics rows for Paintcoder over the last 28 days; do not report keyword volume, ranking or organic traffic until measured.
- Priority queries: how to help someone in Cuba; send a package to Cuba from [country]; ship a laptop to Cuba; send a solar generator/power station to Cuba; send an EcoFlow to Cuba; shipping to Isla de la Juventud; send money/remittances to Cuba; envíos a Cuba desde [país]; enviar laptop/generador/panel solar a Cuba; agencia de envíos a Isla de la Juventud.
- Priority audiences: Cuban diaspora and relatives in the US/Florida, Canada, Spain and EU; people already sending packages/remittances; people with spare electronics or renewable-energy equipment; personal networks and creator/tech communities. Product Hunt is not a good primary donor audience for a personal support request.
- Donor trust requires a concrete, itemized plan, real photographs with privacy checks, consistent updates, a clear personal identity, honest non-charity status, direct questions answered and visible evidence when items arrive. Never use false urgency, fabricated poverty, invented testimonials, fake progress bars or guaranteed outcomes.


## Latest verified release — 2026-12-14
- Main branch has no open pull requests. No PR is waiting to be merged.
- Latest verified content release: deployment `b5145dbd-46f8-4509-8257-35350a665cac`, Worker version `194a7eab-c566-41b4-a851-6e21661826bc` (version 41), 100% traffic, created 2026-12-14 05:53:17 UTC. It binds `DB` to production D1 `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`). Later documentation-only commits may create another identical Worker version; check Cloudflare before reporting the current deployment ID.
- The public bilingual donor guide now includes direct links for Cubamax, DimeCuba, Cuballama (equipment, data top-ups and food), Fast AM (electric bike/solar), ITG Envíos and Ogbesa (EcoFlow, solar kit and electric bike). Delivery and battery caveats are documented in `docs/SEO_GEO_DONOR_RESEARCH.md`.
- Last successful isolated Preview build: `d338e612-62b4-42c8-8cf0-b90ac7af4cf3`, `npx wrangler preview`, stable URL `https://main-paintcoder.raybg.workers.dev`, unique URL `https://9bbc3922-paintcoder.raybg.workers.dev`. That build succeeded after the mobile CSS fix and initial vendor links, but before the final Ogbesa solar/e-bike and Cuballama data/food links. A later Preview build was queued but cancelled after remaining queued; the final content is live on Production version 41.
- Production D1 contains 1 seeded post, 0 post images and 0 comments. Preview D1 contains 3 posts and 2 photos; those photos are not on Production.
- Both uploaded photos have bilingual story copy and alt text in Preview. Do not promote them to Production until the worksite tag/third-party identity is removed or consent is confirmed, and the AI Studio screenshot's URL/editor/business data is cropped or redacted.
- Static JavaScript syntax, HTML tag balance, JSON-LD parsing, key page links and the mobile CSS regression rule passed checks. Browser/Android visual review, admin setup/login, post CRUD, media upload, comments moderation and production Forminit end-to-end remain unverified. Do not claim these checks passed.


## Current source of truth
The ordered project plan, audience priority, truthful-story rules, donor/shipping requirements, verified Facebook and YouTube connections, supported publishing/reply actions, QA gates and next steps are maintained in [`AGENTS.md`](AGENTS.md). Always re-check live connectors and Cloudflare deployment state before publishing or releasing. The owner must approve exact social content and material production changes.

## Current release state

The latest admin hardening, owner-reply workflow, bilingual copy/navigation, simplified help guide, contact fallback, visual hierarchy and sitemap corrections are being reviewed in [draft PR #5](https://github.com/rayleblanc/paintcoder/pull/5). Those changes are **not merged or deployed to Production**. The isolated Preview Worker is noindex and uses Preview D1 only. Production admin setup, authentic owner-approved photos, direct-contact details and final mobile upload testing remain pending. Read `AGENTS.md` for the verified QA record and release constraints.
