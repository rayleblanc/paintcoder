# AGENTS.md — Paintcoder operating guide

## 1. Mission and product identity — non-negotiable
Paintcoder is a **personal support page with a visual diary**, created by Rainer, who lives in Nueva Gerona, Isla de la Juventud, Cuba. Its purpose is to help people understand his real circumstances, see what practical support would change, contact him directly, and follow authentic updates and a transparent record.

**This is not** a painting-course website, coding/vibecoding course, developer portfolio, software agency landing page, or generic maker blog. Painting and software development are parts of Rainer's actual life and attempts to earn a living; they are not the product being sold.

Read `docs/EDITORIAL_MISSION.md` before editing copy, layout or content.

## 2. Truthful story and needs
- Rainer paints houses to earn money and self-teaches software development, currently using an Android phone.
- Owner-stated conditions: about three hours of electricity on a typical day and internet around 200 kb/s. Present as approximate current conditions.
- The request is for a better chance at stable work and improved daily living. Never promise equipment guarantees employment, income or success.
- Needs: laptop; EcoFlow-type portable power station; compatible solar panel; internet/mobile data; electric bicycle for local mobility, errands and deliveries; dependable phone and headphones; food, clothes, shoes and other essentials; flexible financial help.
- Laptop and portable power are the primary work-enabling needs.
- Confirm current specifications, shipping route, customs, costs and practical suitability with Rainer before anyone purchases or sends an item.
- The current homepage carries forward the previous public page's $2,000 first-stage target. Treat it strictly as an initial goal, not a supplier quote or verified full budget; keep the explanatory qualifier visible.
- The $2,000 first-stage target is a qualified initial goal carried forward from the previous page, not a supplier quote or complete verified budget.
- Do not add unverified payment handles, crypto addresses, Zelle details, donor counts, progress bars or raised totals.
- Show amounts received or percentages only when supported by the current transparency ledger.
- No claims that Rainer is living in extreme conditions beyond what he has stated. No invented imagery, testimonials, receipts, donations, purchases or personal details.
- Future help to others is an aspiration, not a promise or condition of support.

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

## 3. Editorial and visual direction
- Direction: **A + B — visual diary + documentary editorial**. Do not use the former A + C creator-notebook framing as the primary identity.
- Personal, humane, credible, direct and visually memorable; emotionally resonant without guilt tactics or sensationalism.
- First screen answers: who is asking, where he is, what situation he faces, what help is needed, and how to respond.
- Make the support purpose obvious before the visitor reaches the journal/archive.
- Photos are evidence and storytelling, not decoration. Captions describe only what the photo actually shows.
- Android: one-column flow, consistent card widths, even spacing, predictable image ratios and full-width touch controls. Avoid asymmetric featured layouts that look accidental with one or two posts.
- English primary; Spanish is a complete equivalent.
- No external fonts, heavy JS, autoplay, video backgrounds, paid services or card-required services.

## 4. Photography and story integrity
- Use only photos supplied by Rainer or already verified by him.
- Each photo needs accurate alt text, a concise factual caption, and an optional narrative paragraph based on context he actually provided.
- An image alone does not prove when/where it was taken, who is pictured, who owns an item, or what happened. Do not infer these facts.
- If files or context cannot be located, tell Rainer and ask him to upload them again or identify them. Never fabricate a caption/story.
- Keep originals private unless the owner chooses to publish them. Do not expose EXIF location or sensitive metadata.
- Compress client-side for low bandwidth; keep each upload below 1.8 MB.

## 5. Hosting and architecture
- Repository: `rayleblanc/paintcoder`; public Worker: `https://paintcoder.raybg.workers.dev`.
- Cloudflare Workers Static Assets + Worker API; plain HTML/CSS/vanilla JS.
- D1 binding: `DB`; production `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`); Preview `paintcoder-content-preview` (`7cb82445-9cb8-40e0-989a-b53ff21c08cd`).
- D1 stores posts, status, photo metadata/BLOBs, comments, rate-limit hashes, contact settings and private `pc_setup` auth state.
- No R2, paid services, card-required services or external image hosts.
- Never return `pc_setup` rows from public APIs. Dynamic posts are server-rendered; `/sitemap.xml` is generated from published D1 posts.

## 6. Private publishing panel
- URL: `/admin/`; normal publishing needs no GitHub token, manual GitHub commits or code edits.
- Same-origin `/admin/api/*` endpoints.
- First-run setup uses one-time D1 key and owner password (minimum 24 chars). Store only salted password hash; generate session/rate-limit HMAC keys server-side.
- Sessions: HMAC-signed, HttpOnly, Secure, SameSite=Strict, scoped to `/admin`, seven-day expiry.
- Login rate-limited; mutations require same-origin Origin header.
- Never commit setup keys, passwords, cookies or tokens. One-time key is deleted after setup.
- Admin features: create/edit/draft/publish posts; upload up to four compressed photos; delete posts; moderate comments; configure WhatsApp/Telegram/email.
- Contact links stay hidden until owner configures them.

## 7. Comments and Forminit
- Public comments are optional, moderated and do not require visitor email. New comments enter pending state.
- Keep length limits, honeypot and rate limiting; render untrusted visitor input safely.
- Preserve Forminit ID `ujh1gi1e8xa`, official browser SDK, `js/contact.js`, and fields `fi-sender-fullName`, `fi-sender-email`, `fi-select-topic`, `fi-text-message`, `_gotcha`.
- Do not replace Forminit or claim delivery verified until English and Spanish test messages are visible in its inbox.

## 8. Repository map
- `index.html`, `es/index.html`: support-first bilingual homepage.
- `ways-to-help.html`, `es/como-ayudar.html`: donor guide, shipping routes, payment caveats and FAQs.
- `wall.html`: visual updates archive; `log.html` and `es/transparencia.html`: transparency log; `js/ledger.js` renders verified public ledger entries.
- `support.html`, `es/apoyar.html`: legacy pages; amounts/payment wording are not canonical without owner review.
- `src/index.js`: Worker API, D1 operations, image delivery, SSR articles and sitemap.
- `migrations/0001_paintcoder_blog.sql`: D1 schema.
- `admin/index.html`, `js/admin.js`: mobile publishing panel.
- `js/site.js`, `js/post.js`: public posts and comments.
- `js/contact.js`: existing Forminit handler.
- `style.css`: design system/responsive layout.
- `docs/EDITORIAL_MISSION.md`: canonical mission and photo standards.
- `docs/STRATEGY.md`: audience, distribution, conversion and milestones.
- `docs/SEO_GEO_DONOR_RESEARCH.md`: donor psychology, search intent, GEO, vendor research and payment constraints.
- `docs/PHOTO_STORY_NOTES.md`: verified captions, story context and limits for the currently uploaded Preview photos.
- `docs/PAINTCODER_BLOG_REDESIGN.md`: architecture and QA.
- `docs/IMPLEMENTATION_LOG_2026-12-14.md`: implementation history.

## 9. SEO, GEO and distribution
- Keep public facts in crawlable HTML; use direct question headings, plain answers, bilingual canonical/hreflang, sitemap and internal links.
- Use real first-person updates; no mass-produced location pages or fake testimonials.
- Donor audiences are hypotheses: Cuban diaspora/logistics contacts; painters/contractors; independent software builders; individual supporters reached by trusted introductions; creators/journalists as distribution partners.
- Consult docs/STRATEGY.md and docs/SEO_GEO_DONOR_RESEARCH.md before changing the audience or payment strategy.
- Current GSC baseline is zero returned rows for the last 28 days; do not claim SEO/GEO success until actual impressions, clicks and indexing data appear.
- Never publish an unverified payment handle, wallet, Zelle recipient, or borrowed account. Review current OFAC/provider rules before adding a payment route.

## 10. Privacy, accessibility and low bandwidth
- Do not publish exact home address, private phone, personal email, surname or sensitive personal data without explicit approval.
- Avoid publishing photo EXIF location metadata.
- Provide useful alt text; captions do not replace alt text.
- No carousel that downloads every photo on initial mobile load.
- Respect reduced motion, readable contrast and large touch targets.
- Prioritize low-data pages, responsive image dimensions, lazy loading below the fold and minimal external requests.

## 11. Deployment safety — mandatory
- The owner explicitly authorized the final production release for this support-first version on 2026-12-14. This is not blanket authorization for future unrelated releases. Merge/deploy only after the current QA gates pass and the production target is confirmed.
- Never call Cloudflare production manual-build endpoint with a feature branch.
- Use dedicated Worker Preview only; Preview must use `paintcoder-content-preview`, never production D1.
- After preview, inspect Cloudflare deployment state and confirm production still points to known-good main version.
- A successful build is not proof of browser rendering, Android layout, upload, comments, contact settings or Forminit delivery.
- Do not claim completion until static checks, API smoke tests, Android layout/photo upload, moderation, contact links and English/Spanish Forminit tests are verified.
## 11. Deployment safety — mandatory
- PR #4 is merged to `main`; PR #2 is closed as superseded; PR #3 is merged into its stacked branch. There are no open Paintcoder PRs at this handoff.
- The support-first release is active on Cloudflare Worker `paintcoder`: deployment `f997d88a-06eb-41b7-a372-10d6c38a44f0`, version `61bbeab7-b062-47c1-b76e-c0320969a1d2`, 100% traffic, created 2026-12-14 05:34 UTC.
- Later editorial/payment/logistics corrections were committed to `main` after this deployment and are not confirmed live. Preview-build and verify before the next production deployment.
- Production D1 `paintcoder-content`: one seed post, zero image rows. Preview D1 `paintcoder-content-preview`: three posts and two images. Never copy Preview images to Production as-is.
- Preview photo 1 exposes an identifiable coworker and visible `@YADIEL HERNANDEZ` tag. Obtain consent or blur/crop the coworker and remove the tag before publication.
- Preview photo 2 shows Google AI Studio browser URL, editor/code and a Naples, Florida business dashboard. Crop/redact the URL and editor; verify dashboard data is synthetic or safe before publication.
- Use the Preview Worker and Preview D1 for all pre-release testing. Confirm actual Cloudflare bindings and deployment state after every release.
- A successful build is not proof of browser rendering, Android layout, photo upload, comments, contact settings or Forminit delivery.
- Do not claim completion until static checks, API smoke tests, Android visual QA, moderation, contact links and English/Spanish Forminit tests pass.
- Do not expose production setup keys, home address, wallet address or third-party payment details in code, docs, public pages, screenshots or logs.

## 12. Current handoff and connected services — 2026-12-14
- Default branch is `main`; no PR is open. PR #4 merged the support-first release. PR #2 was closed as superseded; PR #3 merged into its earlier stacked branch.
- The live Worker version is `61bbeab7-b062-47c1-b76e-c0320969a1d2` at 100% traffic. Main contains later content changes that still need Preview build and QA before deployment.
- Forminit `ujh1gi1e8xa` is active and must remain unchanged. The current one-entry inbox contains a test-like `Hola` submission from the Preview URL, not a confirmed supporter lead. No delivery errors/warnings were returned in the 30-day check.
- Windsor.ai social publishing actions exist for Instagram, Facebook Pages, Threads, LinkedIn, TikTok and YouTube, but no personal Paintcoder account is connected. Existing GBP accounts are Bvelt only; never post Paintcoder content to them. The owner must authorize the relevant personal account; show exact copy/media and obtain approval before posting.
- Canva is connected and can create editable campaign assets. It does not publish directly to social accounts here. Prepare the campaign brief and assets; use Windsor.ai for publication after account authorization and approval.
- Search Console is connected for Paintcoder but last 28-day Search Analytics and sitemap reads returned zero rows; free-tier data is cached and cannot be refreshed on demand. This does not prove non-indexing.
- GA4 is connected for Bvelt/LocalFlowPro and another property, not Paintcoder. Resend has only `bvelt.app` verified; never use it as Paintcoder's sender domain. Gmail can send individual owner-approved replies; Forminit can read and organize inbound contact messages.
- Keep USDT or USDC via MetaMask or SafePal; confirm the exact network privately as a private-on-request option. Keep Zelle, Cash App and remittance methods open for private coordination. No public wallet address or third-party payment handle is currently supplied. Never invent one.
- Cubamax advertises direct air-cargo service to Isla de la Juventud. Distinguish cargo flights from Cubana passenger flights HAV–GER; passenger schedules can change and must be reconfirmed.
- The donor guide includes direct links to Cubamax, DimeCuba, Cuballama, Fast AM, ITG and Ogbesa. Fast AM lists an Infinity EB 400 e-bike ($869.99) and 220 W panel ($234.99 before shipping), without confirming Nueva Gerona. Ogbesa lists an ORIS MAXX+ e-bike ($1,549) and River 2 + 45 W solar kit ($400 sea / $420 air), and its coverage table includes Isla de la Juventud. Cuballama also offers mobile data top-ups and food combos; confirm the exact phone/account and island delivery. Verify the exact item, battery, route, final cost and home delivery with the seller before describing it as deliverable.
- The user is 36 and wants a home, reliable electricity, a viable small business/apps and eventually a family. Do not frame the story as extreme poverty, starvation, imminent danger or a course/painting-services offer.
- See `docs/STRATEGY.md` and `docs/SEO_GEO_DONOR_RESEARCH.md` for current audiences, vendor links, donor questions and photo-caption/redaction guidance.



## Connected distribution tools — verified 2026-12-14
- Windsor.ai social publishing actions are available, but only Google Business Profile accounts belonging to Bvelt are connected. No Paintcoder Facebook Page, Instagram, Threads, LinkedIn, TikTok or YouTube account is connected. Never post the personal appeal to a Bvelt business profile.
- Facebook Page, Instagram and Threads can be connected via Windsor.ai OAuth. Facebook's consent flow must be opened in Chrome/Safari (not inside the ChatGPT Android in-app browser) and the correct Page must be selected before Finish. After connection, re-run `get_connectors` and verify account identity.
- Publishing actions require the exact caption/media/target to be shown and the user to confirm before execution. Facebook supports scheduled posts; Instagram image publishing requires a public JPEG URL and an appropriate Business/Creator account.
- Canva is connected and can create editable social campaign assets, but it is not a social publishing connection. Use it for design assets; Windsor.ai publishes after social accounts are linked.
- Gmail can support individually addressed outreach after recipients and message are approved. Resend currently has only `bvelt.app` verified, not a Paintcoder sender domain; do not send Paintcoder outreach through Bvelt's domain.
- Search Console is connected for Paintcoder but returned zero Search Analytics rows and zero sitemap rows within the available 30-day window. GA4 has no Paintcoder property connected (only Bvelt, ekorosales-gardens and localflowpro-20e3d). Cloudflare Web Analytics beacon is installed on public pages.

- Ogbesa product options now include solar bundles: River 2 + 45 W panel ($400), Delta 3 Classic + 110 W panel ($899), and Delta 3 Classic + 220 W panel ($1,160). Treat these as seller listings, not guaranteed quotes; verify stock, route and total.
- Metricool's official ChatGPT connector was suggested on 2026-12-14 but is not connected yet. Its Free plan currently allows 1 brand, 20 published posts/month, 30 days of analytics and no credit card; LinkedIn and X are excluded. Use it as the zero-cost social scheduler once the user connects it. ChatGPT setup is documented on the web; Android-specific setup is not documented, so mobile availability must be verified rather than assumed.


## Shipping directory, SEO/GEO and donor acquisition rules (2026-12-14)
- Keep a broad international shipping directory. Do not make the direct Miami–Isle route the site's main message. Organize by sender origin and clearly distinguish direct Isle delivery from Havana plus onward delivery.
- Current agency candidates and known caveats are recorded in README.md and docs/SEO_GEO_DONOR_RESEARCH.md. Keep links official where possible; directory pages are discovery tools only. Verify each provider's current destination, exact product restrictions, battery Wh, customs, insurance, last mile and total quote before stating an item can arrive.
- Do not treat DimeCuba as confirmed Isle delivery: its main shipping page says the Isle is excluded, while a separate editorial article says otherwise. Cubamia Express excludes the Isle from Express service; Directo a Cuba says power stations above 100 Wh are sea-only. Preserve these distinctions.
- SEO/GEO content must answer actual questions plainly, include country of origin and exact destination, be bilingual where practical, include visible updated dates and structured data only for visible factual content. Do not invent keyword volumes. GSC returned zero Paintcoder search rows for the last 28 days.
- Donor psychology: trust, specific use of funds, identity, transparent status, consistent updates and shareability matter. Be candid, not manipulative. No fake crisis, false scarcity, invented receipts, false charity status, false social proof or guaranteed outcomes.
- Primary audiences are diaspora/relatives and people who already send packages to Cuba, especially US/Florida, Canada, Spain and EU. Product Hunt is not a primary channel for a personal support request.
- Before public social publishing, approve exact copy, image, account and destination. Use social connectors directly after OAuth; never publish to Bvelt business profiles.


## Mobile layout regression rule
- At widths below 760px, featured journal cards must collapse to one column; `.story-card-featured` must reset its desktop two-column grid. Keep story images on a consistent 4:3 crop and stack the reality stats vertically. This specifically fixes the earlier mobile asymmetry when only two photos were present.

## Latest verified release — 2026-12-14
- Main branch has no open pull requests. No PR is waiting to be merged.
- Latest verified content release: deployment `b5145dbd-46f8-4509-8257-35350a665cac`, Worker version `194a7eab-c566-41b4-a851-6e21661826bc` (version 41), 100% traffic, created 2026-12-14 05:53:17 UTC. It binds `DB` to production D1 `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`). Later documentation-only commits may create another identical Worker version; check Cloudflare before reporting the current deployment ID.
- The public bilingual donor guide now includes direct links for Cubamax, DimeCuba, Cuballama (equipment, data top-ups and food), Fast AM (electric bike/solar), ITG Envíos and Ogbesa (EcoFlow, solar kit and electric bike). Delivery and battery caveats are documented in `docs/SEO_GEO_DONOR_RESEARCH.md`.
- Last successful isolated Preview build: `d338e612-62b4-42c8-8cf0-b90ac7af4cf3`, `npx wrangler preview`, stable URL `https://main-paintcoder.raybg.workers.dev`, unique URL `https://9bbc3922-paintcoder.raybg.workers.dev`. That build succeeded after the mobile CSS fix and initial vendor links, but before the final Ogbesa solar/e-bike and Cuballama data/food links. A later Preview build was queued but cancelled after remaining queued; the final content is live on Production version 41.
- Production D1 contains 1 seeded post, 0 post images and 0 comments. Preview D1 contains 3 posts and 2 photos; those photos are not on Production.
- Both uploaded photos have bilingual story copy and alt text in Preview. Do not promote them to Production until the worksite tag/third-party identity is removed or consent is confirmed, and the AI Studio screenshot's URL/editor/business data is cropped or redacted.
- Static JavaScript syntax, HTML tag balance, JSON-LD parsing, key page links and the mobile CSS regression rule passed checks. Browser/Android visual review, admin setup/login, post CRUD, media upload, comments moderation and production Forminit end-to-end remain unverified. Do not claim these checks passed.
