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
## Current handoff status — 2026-12-14
- Active correction branch: `fix/paintcoder-support-first`.
- Draft PR #4: https://github.com/rayleblanc/paintcoder/pull/4 (targets `fix/forminit-contact`).
- PR #2 (`fix/forminit-contact` into `main`) is still open and remains a prerequisite. PR #3 was merged into `fix/forminit-contact`, not into `main`.
- Stable Preview URL: https://fix-paintcoder-support-first-paintcoder.raybg.workers.dev (uses the separate Preview D1 database).
- Latest application-code commit `8d5f3c4e3fcce62e1853dd8955ee1cfeaaa552ef` completed a successful `npx wrangler preview` build. The later commit `3dcda23cde05ad46dbc9bf4d7a1fd3ea767148ee` only updated photo privacy documentation; no app code changed after the successful build.
- Preview D1 contains three published stories and two uploaded photos with bilingual alt text/captions and story copy. Production D1 currently contains only the initial seed story and no photo records. Do not copy Preview content/photos to Production without explicit approval.
- Production remains on known-good Worker version `bcd3c789-a001-445a-8f5c-462bc70f541d` at 100% traffic. No production deployment or merge was performed for this correction.
- Human Android visual QA, first-run admin/API smoke tests, comment moderation, contact-link tests and Forminit EN/ES delivery tests remain pending.


## Support, payment and content guardrails (2026-12-14)
- Paintcoder is a candid personal support request, not a course, painting-services page, software portfolio or extreme-poverty appeal. User is 36 and wants a home, reliable electricity, a viable small business/apps and eventually a family. Do not invent starvation, imminent danger, income, donors, receipts or guarantees.
- Keep crypto, Zelle, Cash App and remittance options open. Crypto wallet details are private-on-request only; require exact asset and network confirmation. Never invent wallet addresses or publish third-party payment handles. Keep private contact as the route for current payment arrangements.
- Current logistics research and the direct Miami–Isla cargo route are documented in README.md and docs/SEO_GEO_DONOR_RESEARCH.md. Verify the exact item, battery, customs, route, schedule, cost and final delivery before claiming a shipment is possible.
- Two photos remain in Preview D1 only. Photo 1 exposes an identifiable worker and @YADIEL HERNANDEZ tag; require consent or blur/crop before production. Photo 2 reveals Google AI Studio URL/editor/code and a Naples, Florida dashboard; crop/redact and verify dashboard data is safe before production. Never move these photos to Production as-is.
- Windsor.ai social connectors currently show only Bvelt Google Business Profile accounts; no Paintcoder Facebook, Instagram, Threads, LinkedIn, TikTok or YouTube account is connected. Never post a personal support appeal to Bvelt profiles. Connect the user's personal/appropriate channels before direct publishing; show exact copy/media and obtain approval before publish.
- Search Console is connected but Paintcoder returned zero query/page rows in last 28 days. Do not claim search traction. Forminit `ujh1gi1e8xa` remains active and healthy; keep it intact.
