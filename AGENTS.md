# AGENTS.md — Paintcoder: mission, operating rules and continuation plan

> **Read this file first whenever a new AI, developer or collaborator enters Paintcoder.** It is the canonical handoff and decision record. If another document conflicts with this one, follow this file and update the conflicting document rather than creating another parallel plan.
>
> Last consolidated: 2026-12-14. This document records verified connector state and the owner's decisions; re-check live service state before any release or external publication.

## 1. Mission — do not change the product identity

Paintcoder is a **personal support page and visual diary** for Rainer, who lives in Nueva Gerona, Isla de la Juventud, Cuba. It explains his real circumstances, makes practical needs understandable, invites direct contact and records authentic updates and verified support.

It is **not** a charity, a painting-services storefront, a painting/coding course, a vibecoder portfolio, a software-agency landing page or a generic maker blog. Painting and learning software development are parts of his real life and efforts to build a more stable future; they are not services being sold through this site.

**North-star objective:** help improve Rainer's real living and working conditions through useful equipment, practical goods, reliable connectivity, appropriate financial support and a wider network of people willing to help. The aim is a bridge toward greater self-reliance, not a promise of employment, income or success.

The longer-term personal aspirations are a stable home, dependable electricity, the ability to build a small business/apps and eventually a family. Present these as goals, never as achieved facts or guaranteed outcomes.

## 2. Audience and positioning decisions

### Primary audience
Prioritize people in the **United States and Canada** who are financially comfortable and already inclined to help individuals, support practical causes or contribute equipment. Relevant groups include:
- Individual donors and philanthropically minded people.
- Retirees and people with time or resources to support a concrete personal request.
- NGO staff, volunteers and community organizers who can advise, introduce, amplify or help source goods (do not imply Paintcoder is an NGO or charity).
- Technology professionals, independent builders and business owners who may understand the value of a laptop, reliable power and connectivity.
- People with experience sending packages, remittances or equipment to Cuba.

Europe (especially Spain and other countries with established Cuba shipping routes) is a secondary audience. **Cuban supporters remain welcome** and must not be excluded, but Cubans are not the primary acquisition assumption. Keep the message understandable and welcoming to diaspora, friends, family and local supporters everywhere.

These are audience hypotheses, not a licence to profile individuals by private wealth or sensitive traits. Reach people through relevant communities, declared interests and trusted introductions—not scraped lists or unsolicited mass messaging.

### Voice and story
- English is primary; Spanish is a complete equivalent, not an afterthought.
- Be direct, dignified, specific and human. The appeal should be compelling without pity, guilt, sensationalism or false urgency.
- State the truth: Rainer is 36, lives in Cuba, paints houses to earn money and is teaching himself software development, currently with an Android phone. The approximate electricity/internet constraints may be mentioned when current and still accurate.
- Do not invent extreme poverty, starvation, imminent danger, charity registration, tax deductibility, donor numbers, testimonials, receipts, purchases, outcomes or a dramatic rescue narrative.
- Do not make age a defensive talking point. Do not center dangerous migration/boat-crossing arguments or imply that the visitor must agree with a political position.
- Do not claim to be in Africa or any other country. The location is Nueva Gerona, Isla de la Juventud, Cuba.
- The first screen must quickly answer: who is asking, where he lives, what he is trying to improve, what concrete help is useful and how a visitor can respond.

## 3. Needs and support routes

### Priority needs
1. A capable laptop for software development and practical work.
2. A dependable portable power station (EcoFlow-type or equivalent).
3. Compatible solar panel/charging solution.
4. Internet/mobile data and connectivity.
5. Electric bicycle for local mobility, errands and possible work/deliveries.
6. Dependable phone/headphones and other useful equipment.
7. Food, clothes, shoes, housing-related needs and other essentials.
8. Flexible financial help.

The public site's $2,000 first-stage target is carried forward from the previous page. It is only an initial goal—not a supplier quote, complete verified budget or proof that funds have been received. Do not show progress, percentages or raised totals unless the private ledger supports them.

### Money and payment options
- Keep **crypto wallets** as an option (the owner specifically means cryptocurrency when saying “wallet”). USDT/USDC have been discussed; the exact asset, chain/network and wallet address must be confirmed privately before a transaction. Never invent, publish or infer an address.
- Keep Zelle, Cash App and remittance services as possible options for private coordination. Do not remove them from the strategy simply because they are not all available in Cuba or for every donor. State honestly that availability depends on sender country, provider and recipient arrangement; confirm before anyone sends money.
- Do not publish a third party's payment handle or imply an account belongs to Rainer unless he confirms it.
- Do not give instructions to evade financial controls, misrepresent recipients or bypass provider rules. Keep any public explanation concise and factual; the practical route can be discussed privately.
- Paintcoder is an individual support request, **not a registered charity**. Never imply donations are tax-deductible.

### Physical goods and shipping
- Offer direct purchase/delivery as well as money. Donors may buy a specific product from a seller, send a parcel through an agency, or coordinate a private purchase.
- Maintain a broad directory across sender countries: US, Canada, Spain and wider Europe. Do not make Cubamax or a direct Miami–Isle route the only or dominant solution.
- Distinguish clearly between (a) confirmed direct delivery to Isla de la Juventud/Nueva Gerona, (b) delivery to Havana with a separately arranged onward transfer to the Isle, and (c) an unverified/unknown route.
- Include air, sea and mixed air/sea options where a provider currently offers them. Do not imply a Havana-to-Isle onward leg is included unless the provider confirms it.
- Candidate agencies and sellers already researched include Crowley Cuba Express, Cubamia Express, Cubamax, Cuballama, DimeCuba, Ogbesa, Cuban Cargo, Mercado Hogar, Citrino Courier, ExtraEquipaje, Liberty Express, Cubakilos, Directo a Cuba, Cuba Envío, LIVERE CARIBE, ITG Envíos and Fast AM Services. The directory in `docs/SEO_GEO_DONOR_RESEARCH.md` records known conflicts and source links.
- Preserve important caveats: DimeCuba's public coverage statements conflict; Cubamia Express excludes the Isle from its Express option; Directo a Cuba says power stations above 100 Wh are sea-only; some product catalogues do not prove last-mile delivery to Nueva Gerona.
- For every item, confirm stock, exact model, battery Wh/transport acceptance, sender origin, route, customs, insurance, delivery method, last mile, full price and estimated time with the seller/provider before presenting it as deliverable. Prices and schedules change. A directory listing is not an endorsement or guarantee.
- Keep useful product links (e.g. Ogbesa/Cuballama/Fast AM) when current and relevant, but never imply a listing is a verified quote or that a checkout destination selector has been confirmed for the recipient.

## 4. Editorial and visual system

- Chosen direction: **A + B — visual diary + documentary editorial**. Do not revert to A + C creator-notebook as the main identity.
- Personal, documentary, clear and memorable; emotionally resonant without manipulation.
- Photo captions must say only what is known. Images are evidence/storytelling, not generic decoration.
- Mobile-first: consistent card widths, even spacing, predictable image ratios and one-column flow where appropriate. Avoid lopsided featured layouts with only one or two photos.
- At widths below 760px, featured journal cards collapse to one column; `.story-card-featured` must reset its desktop two-column grid. Story images use consistent 4:3 crop and reality stats stack vertically.
- Low-bandwidth first: minimal JavaScript, no external fonts, no autoplay/video backgrounds, lazy-load below-fold images, compress uploads client-side and keep each uploaded image below 1.8 MB.
- Provide accessible contrast, alt text, keyboard support, large touch targets and reduced-motion support.

## 5. Photo, privacy and truth rules

- Use only photos supplied by Rainer or explicitly approved by him. Never generate/source stock imagery to depict him, his home, work, conditions, supporters, donations or deliveries.
- Each photo needs accurate alt text, a factual caption and optional first-person context supplied by Rainer.
- An image alone does not prove date, location, identity, ownership, purchase, delivery or what happened. Ask when context is missing.
- Keep originals private unless the owner chooses to publish them. Strip EXIF/location metadata. Never expose exact home address, private phone, personal email, passwords, setup keys, wallet details or third-party personal data without explicit approval.
- Two previously uploaded Preview photos need review before publication: (1) worksite photo includes another identifiable worker and a visible `@YADIEL HERNANDEZ` tag—obtain consent or blur/crop the person and remove the tag; (2) AI Studio screenshot shows a browser URL, code/editor and a Naples, Florida business dashboard—crop/redact and verify that displayed data is synthetic or safe. Do not publish these unmodified.

## 6. Product architecture and repository map

- Repository: `rayleblanc/paintcoder`; default branch: `main`.
- Public site: `https://paintcoder.raybg.workers.dev`.
- Stack: Cloudflare Workers Static Assets + Worker API, D1, plain HTML/CSS/vanilla JS. No paid services, no card-required services, no R2.
- Worker: `paintcoder`; D1 binding: `DB`.
- Production D1: `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`). Preview D1: `paintcoder-content-preview` (`7cb82445-9cb8-40e0-989a-b53ff21c08cd`). Confirm current bindings before operations; never point Preview at Production.
- `src/index.js`: Worker API, D1 operations, image delivery, server-rendered articles and sitemap.
- `migrations/0001_paintcoder_blog.sql`: D1 schema.
- `admin/index.html`, `js/admin.js`: private mobile publishing panel.
- `js/site.js`, `js/post.js`: public posts/comments.
- `js/contact.js`: Forminit handler.
- `style.css`: visual system and responsive layout.
- `index.html`, `es/index.html`: bilingual support-first homepage.
- `ways-to-help.html`, `es/como-ayudar.html`: bilingual donor guide, payment routes, product links and shipping directory.
- `wall.html`: visual updates archive.
- `log.html`, `es/transparencia.html`, `js/ledger.js`: transparency record and verified ledger.
- `support.html`, `es/apoyar.html`: legacy pages; do not treat their amounts/payment wording as canonical without owner review.
- `docs/EDITORIAL_MISSION.md`: editorial mission/photo standards.
- `docs/STRATEGY.md`: audience, distribution, conversion and milestones.
- `docs/SEO_GEO_DONOR_RESEARCH.md`: donor research, search intent, provider directory, source links and connector audit.
- `docs/PHOTO_STORY_NOTES.md`: photo caption/context/privacy notes.
- `docs/PAINTCODER_BLOG_REDESIGN.md`: architecture and QA notes.
- `docs/IMPLEMENTATION_LOG_2026-12-14.md`: implementation history.
- Keep this file canonical; update README to link here and summarize the mission, setup and key links, not duplicate a competing plan.

## 7. Private publishing panel, posts and comments

- Admin URL: `/admin/`. The owner must be able to publish from Android without editing GitHub or code.
- Normal publishing should support create/edit/draft/publish, up to four compressed photos, delete posts, moderate comments and configure WhatsApp/Telegram/email.
- Same-origin API under `/admin/api/*`.
- First-run setup uses a one-time D1 key and owner password (minimum 24 characters). Store only a salted PBKDF2-HMAC-SHA-256 password hash (100,000 iterations); generate session/rate-limit HMAC keys server-side. Delete one-time key after setup.
- Existing legacy salted SHA-256 hashes are verified only for backward compatibility, then upgraded to PBKDF2 on the next successful login. Do not downgrade or reset the owner's password as part of this migration.
- Sessions: HMAC-signed, HttpOnly, Secure, SameSite=Strict, scoped to `/admin`, seven-day expiry. Login rate-limited; mutations require same-origin Origin header.
- Never commit setup keys, passwords, cookies or tokens. Never expose private `pc_setup` rows through public APIs.
- Public comments are optional and moderated; new comments enter pending state; no visitor email required. Keep length limits, honeypot, rate limiting and safe rendering of untrusted input.
- Owner replies are stored separately in `comment_replies`, can be edited/removed from the admin panel, and render publicly only alongside approved comments. Apply `migrations/0002_comment_replies.sql` to Preview before testing; never run it against Production as part of preview QA.
- Test the entire mobile lifecycle: admin login, create/edit/draft/publish, photo upload, public rendering, comment submission, moderation, deletion and backups. Do not claim the admin panel works merely because its files exist.

## 8. Contact and Forminit

- Preserve Forminit ID `ujh1gi1e8xa`, official browser SDK, `js/contact.js`, fields `fi-sender-fullName`, `fi-sender-email`, `fi-select-topic`, `fi-text-message`, `_gotcha`.
- Do not replace Forminit with Web3Forms or another service unless the owner explicitly changes the decision.
- Test English and Spanish submissions and verify they arrive in Forminit inbox before claiming delivery works. A previous check found one test-like `Hola` from Preview; do not count it as a supporter lead.
- Keep WhatsApp, Telegram and email contact links configurable in admin and hidden until owner configures them.
- The owner needs a simple way to read and reply to real enquiries, messages and even critical feedback from Android. Preserve moderation and spam protection without making the contact form unusable.

## 9. Audience acquisition, SEO and GEO

- Build crawlable bilingual pages answering actual donor/logistics questions: how to help an individual in Cuba, buy/send a laptop, send a power station/solar panel, support connectivity, ship to Nueva Gerona, and how Havana onward delivery works.
- Use clear English/Spanish equivalents, canonical/hreflang, sitemap, internal links, visible update dates and structured data only for facts visibly present on the page.
- Do not invent keyword volumes, SEO success, AI citations or indexing. Current documented Search Console baseline returned zero query/page rows and zero sitemap rows in the last 28 days; this does not prove non-indexing. Recheck current property, sitemap and URL inspection.
- GA4 did not have a Paintcoder property in the last recorded audit; do not confuse Bvelt/other properties with Paintcoder. Cloudflare Web Analytics beacon was reported installed.
- No mass-produced city pages, fake testimonials, fabricated citations, scraped donor lists or unsolicited mass DMs.
- Primary channels to test: Facebook Page and YouTube, then relevant communities and search. Instagram/Threads/LinkedIn may be added after the correct Paintcoder accounts are connected. Use individual, relevant outreach with owner-approved recipients and copy.
- Measure qualified enquiries, offers, direct product purchases, items actually received, verified financial support, shares/referrals, search impressions/clicks and repeat engagement—not page views alone.
- Canva can create editable assets. It is not the publishing destination. Use the connected social connector for posting where supported.

## 10. Verified connector state — rechecked 2026-12-14

### Windsor.ai Social Media
The latest live `get_connectors(include_not_yet_connected=true)` check returned:
- **Facebook Organic — connected:** Page `Things I Think`, account ID `847820485088678`. Available actions include text/link posts, photo posts, multi-photo posts, Reels/video, scheduled-post listing, Messenger `send_message`, update/delete and photo upload.
- **YouTube — connected:** account `rainerblanco405@gmail.com`, account ID `198962`. Available actions include video upload, playlist management, metadata/thumbnail updates, comment moderation and public replies to comments.
- **Google Business Profile — connected accounts are Bvelt/Bvelt Pro only.** Never use these for Paintcoder.
- Instagram, LinkedIn Organic, Threads and TikTok Organic currently return no connected Paintcoder account. Their OAuth connection flows are available. Instagram should be a Business or Creator account; TikTok needs video-first content; LinkedIn is optional and should be used only if the owner wants a public professional identity for this appeal.
- **Pinterest Organic — not yet connected, but available through the general Windsor.ai connector:** live action discovery returned `create_board` and `create_pin`. It can create a public board and publish an image Pin with a public image URL, alt text, description and destination link. This is a useful evergreen visual-search channel; a free Pinterest Business account is available. Connect via Windsor OAuth when the owner is ready.
- A connector may expose write actions even when no account is connected; that does not mean publishing is ready.
- Facebook's current action list includes Messenger replies but does not expose a general public Page-comment reply action in the checked list. Do not promise public comment replies there until the connector exposes a supported action.
- YouTube supports public replies to top-level comments and moderation. These actions consume YouTube API quota.
- Facebook photo upload requires the connector's file-upload action; publishing from a public image URL is another supported path. YouTube video upload requires a publicly accessible video URL (up to 100 MB); default privacy is private unless deliberately changed.
- **Never publish automatically.** Before every post/video/comment reply, show the exact account, copy, media, link, visibility and schedule to the owner and obtain approval. Do not use Bvelt GBP accounts. Do not claim an action succeeded until the connector confirms it.

### Other connected services
- GitHub: connected for repository files, branches, commits and PR work.
- Cloudflare: connected for Worker, builds, D1 and deployment checks.
- Forminit: active form `ujh1gi1e8xa`; preserve.
- Canva: connected for editable design assets.
- Google Search Console: Paintcoder property connected; last recorded read had zero rows in the 28-day window.
- GA4: no Paintcoder property in last recorded audit.
- Resend: only `bvelt.app` was verified in last recorded audit. Never send Paintcoder messages through Bvelt's domain.
- Gmail: can support individually addressed, owner-approved replies/outreach.
- Automations: can be used for recurring checks after cadence is chosen.
- **Bing Webmaster Tools — not connected:** Windsor.ai exposes a `bing_webmaster` data connector, but it is manual and requires a verified site URL plus a sensitive API key entered in its secure form. Bing Webmaster Tools itself is free; its sitemap, URL inspection and IndexNow features can help discovery in Bing/Copilot. Never ask the owner to paste an API key in chat.
- **Metricool — available plugin, not installed/connected in the latest directory check:** Free plan: one brand, up to 20 planned posts/month and 30 days of analytics; no LinkedIn/X. Its supported network list includes Facebook, Instagram, Threads, Pinterest, TikTok and YouTube. It was already suggested to the owner on 2026-12-14; do not repeat the install suggestion. Optional only if a unified scheduler materially simplifies operations.
- **vidIQ — plugin suggestion surfaced 2026-12-14; connection not confirmed:** Free plan includes 150 AI credits/month and limited keyword/video research. MCP research/AI actions consume credits; use only the free allowance and stop before any paid upgrade. Useful for YouTube topic/title/thumbnail research; Windsor already handles publishing/replies.
- **OpenSEO hosted — not suitable for ongoing $0 use:** free signup is only $0.50 one-time usage; hosted plans start at $10/month. Search Console data is free there, but ongoing keyword/backlink/rank research is paid. Do not subscribe.
- **Reddit, Quora and Nextdoor via Windsor:** Reddit's discovered actions manage Reddit Ads, not organic posts; Quora and Nextdoor returned no write actions. Do not connect expecting free organic publishing. Reddit participation remains manual and subject to each community's rules.
- Windsor.ai lists 350+ sources, but most are analytics, CRM, commerce or paid-ad integrations—not free organic distribution. Do not connect irrelevant sources or paid-ad accounts merely because they are listed.
- Figma, Linear, PostHog, Datadog and Cloudflare Docs may support design, task tracking, product analytics, monitoring and technical research; use only when materially relevant.
- Recheck connectors live before assuming an account remains connected or that a write action is still available.

## 11. Execution plan — ordered continuation

### P0 — Establish a trustworthy source of truth
- Read this file, README, current branch state, recent commits, PRs, current Worker deployment and D1 bindings before editing.
- Remove stale contradictory handoff statements in README/docs; link them to this file.
- Record exact branch, commit, build/deployment IDs and QA status after each meaningful change. Do not guess current deployment state from old IDs.

### P1 — Verify the site before new features
- Inspect live English and Spanish homepages, donor guides, transparency pages, journal, contact form and admin.
- Check first viewport clarity, language parity, payment wording, product/shipping links, mobile symmetry, accessibility and low-bandwidth performance.
- Verify canonical/hreflang, sitemap, robots, structured data, internal links and Search Console indexing.
- Separate verified facts, owner statements, provider claims and unverified items.

### P2 — Make owner operations genuinely easy on Android
- Verify private admin setup/login and session security.
- Test photo upload and publishing end-to-end from a mobile-sized viewport; make upload simple, resumable where feasible, compressed and robust on weak connections.
- Test comments pending/moderation and owner reply workflow.
- Verify contact settings and Forminit delivery in both languages.
- Ensure no private setup material, EXIF, personal data or third-party identifiers leak.

### P3 — Finish donor clarity and logistics
- Make laptop and portable power the first practical priorities, while keeping all other needs visible.
- Preserve crypto, Zelle, Cash App and remittance as private-coordination options; publish no invented handles/addresses.
- Expand and maintain the multi-country shipping directory. Clearly label direct Isle delivery vs Havana plus onward transfer vs unverified. Keep seller links, but require a fresh written confirmation for exact item and route.
- Add a transparent “before you buy/send” checklist and a simple update/ledger process. Do not invent a budget or progress.

### P4 — Prepare and run a measured social campaign
- Facebook Page `Things I Think` and YouTube `rainerblanco405@gmail.com` are connected. Audit their existing content, profile identity and audience context before campaign launch; do not assume account name alone proves brand alignment.
- Next new social channel to connect: **Pinterest Business** (free account) via Windsor `pinterest_organic`; create boards such as `A Personal Story from Cuba`, `Practical Ways to Help`, `Power & Connectivity`, and `Learning to Build Software`, then publish original Pins linking to the matching Paintcoder pages. Do not create generic spam Pins.
- Next optional connection: Instagram Business/Creator, then Threads. TikTok only if the owner can supply short real footage and is comfortable publishing it. LinkedIn is lower priority and should be an honest personal profile, not a fabricated organization.
- Use Metricool only if the owner wants a single scheduler: Free allows 20 posts/month for one brand; it is not necessary if Windsor.ai is sufficient. Do not upgrade.
- vidIQ Free can support YouTube keyword/topic research with a limited 150-credit monthly allowance; check credit cost before using AI actions and never purchase credits.
- Create a small batch of truthful English-first assets with Spanish variants. Use real owner-approved photos only; no generated hardship imagery.
- Plan distinct Facebook feed posts and YouTube videos/Shorts; YouTube requires actual video media, not just a caption. Do not promise that a still image can be published as a proper video.
- For each publication, present copy, media, account and visibility to owner for approval; then publish through Windsor.ai and verify the returned post/video ID/URL.
- Establish a light reply routine for Facebook Messenger and YouTube comments. For public Facebook Page comments, use a supported connector action only if it becomes available; otherwise tell the owner what can/cannot be handled directly.
- Do not use scraped contacts or mass unsolicited messages. No paid ads.

### P5 — Measurement and iteration
- Connect/create a Paintcoder GA4 property only if the owner wants event-level analytics and the setup remains free.
- Add the Paintcoder site to free Bing Webmaster Tools, verify ownership, submit the sitemap and enable IndexNow where supported. Consider Windsor's `bing_webmaster` connector only if the owner wants its API reporting and can enter the API key securely.
- Check Search Console, Bing Webmaster Tools, Cloudflare analytics, Forminit and social metrics on a recurring basis. Do not interpret zero rows as proof of zero indexing/visitors without further verification.
- Track qualified contact, concrete offers, product delivery, verified support and referral source.
- Update strategy based on real evidence; keep hypotheses separate from results.

### P6 — Final release and handoff
- Run static checks, Worker build, Preview API smoke tests, mobile/browser visual QA, admin/photo/comment tests and English/Spanish Forminit tests.
- Preview must use Preview D1 only. Verify production target and bindings before any production deployment.
- Never deploy an untested feature branch or use production as a test environment. A successful build alone is not complete QA.
- The owner previously authorized a specific support-first production release on 2026-12-14, not blanket future releases. For future material releases, complete QA and obtain explicit owner approval when needed.
- Close completed work in this file with commit/build/deployment references and unresolved items. Keep no orphaned PRs and do not leave the next AI guessing.

## 12. Rules for every AI/developer entering the project

1. Start here. Then read `README.md`, `docs/EDITORIAL_MISSION.md`, `docs/STRATEGY.md`, `docs/SEO_GEO_DONOR_RESEARCH.md`, `docs/PHOTO_STORY_NOTES.md` and `docs/PAINTCODER_BLOG_REDESIGN.md` as relevant.
2. Inspect the current code and live connector state. Do not assume an earlier assistant's claimed change succeeded.
3. Prefer connected GitHub/Cloudflare/Forminit/Windsor/Canva/Gmail tools over asking the owner to do manual work, but never invent tool capabilities.
4. The owner uses Android, has limited laptop/power windows and slow internet. Prefer low-bandwidth, mobile-friendly workflows and only request manual steps that truly require the owner.
5. Respect the zero-budget/no-card constraint. Do not add paid subscriptions, card-required storage or paid AI dependencies without explicit approval.
6. Do not use Paintcoder's personal appeal on Bvelt business accounts or Bvelt domain/email.
7. Do not send messages, publish content, change public payment details or deploy material changes without the appropriate owner approval.
8. Keep documentation current. Every significant change must record what changed, why, how it was tested, what remains unverified and where the next AI should continue.
9. Do not say “done” when only code/build is complete. Distinguish implemented, built, previewed, deployed and independently verified.
10. The goal is a finished, usable, credible support site and sustainable outreach—not endless audits, speculative features or more planning documents that do not move the work forward.


## 13. Current QA and release state — 2026-12-14

- Current isolated work is in draft PR [#5](https://github.com/rayleblanc/paintcoder/pull/5). Do not merge or deploy to Production without the owner's explicit release approval.
- Preview Worker `paintcoder-review` uses only the Preview D1 database and a noindex static-asset proxy pinned to an immutable Git commit. It is for review only; never treat its URL as the public canonical site.
- Preview checks passed for the bilingual homepages, Spanish admin panel, 301 redirects from both legacy support URLs, 14-URL dynamic sitemap and public owner-reply rendering/moderation. Temporary QA comment/reply rows were removed.
- Password storage in the branch uses PBKDF2-HMAC-SHA-256 with 100,000 iterations and a per-password random salt. Cloudflare Web Crypto rejects iteration counts above 100,000 in this runtime. Existing salted SHA-256 hashes are accepted only for migration and are upgraded on successful login.
- Production admin setup is still pending: `/admin/api/status` returns `setup_required: true`; Production D1 currently contains the one-time setup key but no password/session secrets. Never read, print, or disclose the setup key. Complete setup only after an approved Production release and through the private admin flow.
- Forminit `Paintcoder Contact` (`ujh1gi1e8xa`) is active/public. Latest seven-day health check had no issues. One unread “Hola” submission is a Preview test, not a supporter lead; its email notification was successful.
- Do not publish the two existing Preview photos until the identifiable worker/tag is consented to or removed and the unrelated business-dashboard screenshot is cropped/redacted and verified safe. The owner still needs to provide authentic, approved photos and any direct-contact handles.
- No Production D1 writes, merge, Production deployment or public content publication were performed in this continuation.


- Cloudflare environment audit (2026-12-14): Production Worker `paintcoder` has no `vars` and no Worker secrets; the only required bindings are Static Assets (`ASSETS`) and Production D1 (`DB`). Preview `paintcoder-review` likewise has no vars/secrets and binds only Preview D1. This is intentional: the Worker source reads only `env.DB` and `env.ASSETS`; contact settings live in D1 `site_settings`, while admin password/session/rate keys are generated during private first-run setup and stored in D1 `pc_setup`. Do not add unused variables or fabricate personal contact details. Production contact settings are empty until the owner provides handles.
- Production D1 currently has one published seed post (`the-first-note`) with zero photos and a generic excerpt. It is real code/data, but weak as a first public story. Do not invent a replacement or publish generated imagery as documentary evidence. The Worker previously drew a beige FIELD NOTES art tile when a post had no image; branch `js/site.js` removes that fake visual treatment. The owner must approve authentic photos and a first-person note before publication.
- Branch UI refinements: replace the empty direct-contact panel message with a clear Forminit fallback, reduce the visual dominance of the provisional $2,000 planning figure without inventing a new budget, and collapse the long country-by-country shipping directory behind an accessible disclosure in both languages. All detailed provider options remain available.
- Live Production still runs the pre-PR version until the owner approves a release. Do not confuse branch/Preview changes with the current public site.

- Photo review (2026-12-14): Production D1 still has no published photos. Preview D1 contains two JPEG uploads, both attached to draft posts only: (1) a renovation-site portrait with a coworker visible (900×1600, 197,352 bytes); (2) a phone screenshot of Google AI Studio and a dark business-management app (720×1600, 142,695 bytes). These files are already small enough for mobile delivery; do not recompress existing originals just to change their dimensions. Keep both posts as drafts. Do not publish the coworker photo without consent or a crop that removes them; do not publish the private-project screenshot unless every identifying/client detail is safely removed and the owner approves it.
- Photo UI update on the finish branch: article photos are constrained to the reader viewport on mobile and preserve portrait framing; admin previews are mobile-friendly; each uploaded photo now has its own English and Spanish accessible description, stored separately in post_images.alt_en/alt_es; story cards use the cover photo's alt text instead of repeating the post title. The new upload code retains the existing 1600px client-side compression ceiling and 1.8MB file limit. No production data or media was changed.
- Workers AI research: current Cloudflare documentation lists 10,000 Neurons/day free on Workers Free, with requests failing after the daily allowance unless the account is upgraded. The model catalog lists @cf/meta/llama-3.2-11b-vision-instruct with vision capability and no require_workers_paid flag. Possible future private-admin use: draft alt text, translate captions, classify comment tone/spam, or prepare a suggested reply. Never auto-publish, auto-reply, invent personal history, or let a public visitor call the model. Every generated suggestion must remain private until Rainer edits and explicitly approves it. No AI binding or public AI endpoint has been added.

- Admin security hardening (2026-12-14): Cloudflare Worker Secrets are now provisioned on both Production and Preview: SESSION_SIGNING_KEY, RATE_LIMIT_HMAC_KEY and APP_ENCRYPTION_KEY. Values must never be printed, committed or copied into docs. The finish branch uses these for session HMAC, IP-rate-limit HMAC and AES-GCM encryption of the TOTP seed; D1 remains for password hash/salt, recovery-code hashes and session version. The Production Worker has not yet been deployed with this code, so the new Production secrets are provisioned but not active until an approved release.
- Security controls in the finish branch: 24-character minimum password; PBKDF2-HMAC-SHA-256 at 100,000 iterations with a per-password salt (Cloudflare Web Crypto ceiling verified); TOTP with one-time counter replay prevention; ten one-use recovery codes stored as hashes; 5 attempts per 15 minutes; 12-hour HttpOnly/Secure/SameSite=Strict session cookie; session-version revocation on logout; same-origin checks for state-changing admin requests; no public access to publishing/comment/settings APIs. Preview unauthenticated GETs to admin posts/comments returned 401. Preview reports setup_required=true because the previous partial admin enrollment had no TOTP seed; do not mistake this for a completed owner login.
- Upload security: the Worker now rejects more than four photos, combined uploads above 5 MB, and JPEG/PNG/WebP files whose binary signature does not match the declared MIME type. It continues to enforce 1.8 MB per image and escaped public text rendering.

- Public contact preference confirmed by owner: Telegram @Rainer90 and email brainer397@gmail.com; no WhatsApp number is to be published or requested. Production D1 and Preview D1 `site_settings` now contain `contact_telegram=https://t.me/Rainer90`, `contact_email=brainer397@gmail.com`, and an empty `contact_whatsapp`. The current deployed site's `/api/settings` endpoint reads these records dynamically, so public Telegram/email links can be live without a Worker code deployment. The private admin UI on the finish branch now exposes only Telegram and email. Forminit activity currently reports notifications sent to a masked `r***@gmail.com`; its notification recipient cannot be changed with the currently available Forminit connector actions. Do not claim that form notification delivery to brainer397@gmail.com is configured until this is changed and tested in Forminit.


## SEO/GEO release gate — 2026-12-14

- Public canonical paths are extensionless because Cloudflare redirects the .html aliases. Keep sitemap, canonical, hreflang and internal links on the final extensionless URLs.
- The Spanish updates page is included in the finish branch at /es/novedades; Production currently returns 404 until that branch is released.
- Google Search Console accepted the sitemap submission but reports Could not fetch and zero discovered pages. A separate external fetch retrieved the sitemap; do not claim Google indexing is complete.
- Google URL Inspection reports the homepage indexed. Clean canonical pages tested in Search Console are live-fetchable and indexable, but not yet discovered/indexed. Manual requests were blocked by Google's daily quota.
- The finish branch contains updated dynamic sitemap paths and lastmod, Open Graph/Twitter metadata, bilingual entity markup, refreshed llms.txt and retrieval-vs-training crawler rules. Release only after CI and the existing admin security/upload/contact release gates are satisfied.


## Latest SEO/GEO indexing verification — 2026-12-14

See [`docs/SEO_GEO_INDEXING_STATUS_2026-12-14.md`](docs/SEO_GEO_INDEXING_STATUS_2026-12-14.md) for the live Search Console result: Google fetched the sitemap (9 submitted URLs, 0 errors, 0 warnings; last download 09:38 UTC), while the last-28-day Search Analytics read returned no rows. This is not proof that no URLs are indexed. The Search Console connector is read-only for URL inspection; no new manual request-indexing action was submitted, and the previously exhausted daily quota must be rechecked after reset. Bing Webmaster Tools/IndexNow are not yet configured. PR #5 contains the clean extensionless dynamic sitemap, Spanish updates path and post `lastmod` values; do not treat CI success as production deployment or bypass the remaining release gates.


Live crawl follow-up: English/Spanish homepages and post routes have matching canonical URLs. Production help, updates and transparency pages redirect from `.html` to extensionless paths but still expose the old `.html` canonical, and the production sitemap includes five redirected `.html` URLs. PR #5 corrects the canonical metadata and dynamic sitemap (including the Spanish updates archive); keep this as a release priority. This live fetch is not a Google URL Inspection test.


IndexNow: PR branch adds the public root key file `2697781011f5d3094e4efc860f688afc.txt` and `.github/workflows/indexnow.yml`. It is prepared but **not submitted**; after an approved merge and successful Production deploy, the workflow waits for the key file and submits the 10 canonical URLs. It is triggered by public-content pushes and supports manual dispatch; D1-only mobile-admin post publications are not yet wired to IndexNow. See the SEO/GEO status report.


PR Preview SEO QA: the preview sitemap has 10 canonical production URLs (no `.html` aliases); the preview help guide uses the extensionless canonical and production Open Graph URL. Homepage `WebSite`/`Person` and bilingual help-page `FAQPage` JSON-LD parsed successfully; dynamic post rendering emits `BlogPosting` JSON-LD. The preview is not production and must never be submitted to search engines.


## Final release status — 2026-12-14 (supersedes earlier draft/preview notes)

- PR #5 was merged to `main` as `f2205d83d7d4feb15b121b369d220e4e637d6303`. GitHub Actions QA run #17 (PR head) and run #18 (post-merge main) passed.
- Cloudflare production deployment: `a1373f62-3839-4dc0-8773-a5786c474863`; Worker version `186bdd05-87d5-4361-91b1-badd2ac7bed7`, 100% traffic. Version metadata confirms `DB` binds to Production D1 `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`).
- Production sitemap now returns 10 canonical extensionless URLs, including the Spanish updates page. Production live fetch confirms `/es/novedades` is available.
- IndexNow key is live; GitHub Actions workflow run #1 succeeded and POSTed the 10 canonical URLs to IndexNow. Do not claim this guarantees indexing.
- Google Search Console sitemap was resubmitted successfully and shows “Correcto”; UI currently reports 9 discovered pages while processing the updated 10-URL sitemap. English homepage URL Inspection says indexed; live test passed. Manual Request indexing was blocked by daily quota, so no new manual request was submitted.
- Production admin enrollment remains incomplete: `/admin/api/status` returns `setup_required: true`. Owner must complete the first-run setup directly at `/admin/` using the private one-time setup key, a 24+ character password and an authenticator. Never read, print, or share the key.
- No new stories or photos were published. Preview photos remain excluded pending consent/redaction and owner approval.
- Detailed evidence: `docs/SEO_GEO_INDEXING_STATUS_2026-12-14.md`.
