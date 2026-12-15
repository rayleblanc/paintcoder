# Paintcoder — canonical handoff for future chats and agents

## Mission
Paintcoder exists to help its owner improve real living and working conditions through genuine financial support, compatible goods/equipment, practical expertise, introductions and opportunities. It must make it easy for visitors to understand the story, assess needs and evidence, ask questions, and choose a meaningful way to help.

The primary outcome is real support and practical improvement, not page views, chat engagement, wallet clicks or a polished story alone.

## Product principles
- The site is a human, credible experience—not a wallet landing page, store, affiliate site, public social network or conversion bot.
- Keep direct financial support visible. Also accept relevant equipment, sourcing help, supplier introductions, expertise, opportunities, questions and criticism.
- A visit, share, wallet copy, chat or form submission is not a donation. Only confirmed receipts and outcomes count as support.
- Use positive human motivations confidently (empathy, purpose, personal satisfaction, moral identity, pride, ego, optional recognition, reciprocity/karma and belonging) without guilt, coercion, deception, vulnerability targeting, fake urgency/scarcity, donor rankings or gamification.
- Be explicit about verified facts, owner-declared facts and unknowns. Never invent prices, quotes, budgets, shipping routes, customs rules, milestones, progress or outcomes.
- English-first acquisition with Spanish parity. Low-bandwidth and mobile-first. No paid dependencies, card-required services or unnecessary third-party tracking.

## Audience and discovery
Reach people who are already interested in helping, but also people researching products and problems that overlap with real needs: laptops, phones, portable power, solar accessories, refurbished equipment, connectivity, mobility and crypto contribution methods. The bridge must be natural and voluntary; Paintcoder is not selling products and must never tell people to buy duplicates.

Explore problem-led search content, relevant communities (only where participation rules allow), professional allies, suppliers/refurbishers/repair specialists, a shareable project brief and evidence-linked progress. Select only one or two small tests at a time and measure qualified offers, usable introductions and confirmed outcomes—not just traffic.

## Operating instructions for the assistant / any future AI
1. Read this file, AGENTS.md, docs/PAINTCODER_EXPERIENCE_PLAN.md and docs/PAINTCODER_COMPANION_SPEC.md before meaningful changes.
2. Be proactive: scan audience/search intent, acquisition, trust/evidence, visitor journey, practical sourcing, inbox/publishing operations, mobile/low-bandwidth usability and reliability. The owner should not have to invent every idea.
3. Present only the strongest few opportunities, with evidence, uncertainty, cost, smallest test and success measure. Do not produce endless brainstorms or audits.
4. Use connected GitHub, Cloudflare, Forminit, Resend, Search Console/GA4, Canva and other authorized integrations when materially useful. Respect zero-budget/no-card constraints.
5. Routine organic content strategy, creative production and publishing on already authorized connected channels are delegated to AI under the standing content authorization. Preserve owner approval for sensitive personal disclosures, identity/profile changes, spending, purchases, legal/financial claims, applications, third-party outreach and other material decisions.
6. Work directly in main where safe; avoid opening PRs that will be left hanging. Do not leave unfinished branches/PRs without a clear reason.
7. Run relevant tests, inspect production telemetry/logs, verify the active Cloudflare deployment at 100%, and smoke-test the visitor journey. Build success alone is not proof of production correctness.
8. Update canonical docs after meaningful decisions, completed work, regressions or handoffs. Record commit IDs, QA outcomes, deployment IDs/versions and what remains unverified.
9. Never report events as visitors, messages as leads, wallet clicks as contributions, or a deployment as a user outcome.
10. Close completed items. Do not reopen E3/C3 or create new phases for cosmetic reasons. Once bounded launch blockers are resolved, move to maintenance and measured acquisition.

## Current repository and canonical documents
- Repository: rayleblanc/paintcoder
- Main branch: main
- Strategic/experience plan: docs/PAINTCODER_EXPERIENCE_PLAN.md
- Agent instructions: AGENTS.md
- Companion behavior and technical boundaries: docs/PAINTCODER_COMPANION_SPEC.md
- Current evidence and next execution order: section 19 of the experience plan.

## Completed work that should stay closed
- E3 bilingual practical explainers: software-work setup (laptop, power, compatible solar, connectivity) and everyday stability/mobility. Do not redesign or duplicate.
- Companion C3 routing/fallback, caps, cooldowns, kill switch, PII handling and tests. External provider secret slots exist but are empty; Workers AI is the no-key fallback. Do not claim external providers are configured.
- Product-intent SEO/GEO strategy and proactive opportunity discovery backlog are documented. They are strategy/hypotheses, not proof that pages have been published or demand exists.

## Latest verified state — 2026-12-15
- Commits a788ad1a88a7238658b8ad5c840a841d05d99af2 (experience opportunity backlog) and 70818ea5d6bc937ab4359d4ab43b8366a1db8462 (Companion discovery boundaries) are in main.
- GitHub QA runs #169 and #170 passed all steps, including syntax, deterministic Companion tests, isolated local-D1 HTTP smoke tests and non-deploy build.
- Cloudflare Builds for both commits succeeded. Latest observed deployment version befdfdfc-62d7-4c53-b9c3-1fab5074b26c was active at 100%.
- Cloudflare Observability: 744 paintcoder events in the returned rolling 24-hour daily bins; these are not unique visitors. Zero active Worker issues. A 24-hour HTTP query returned 60 404s (no 5xx in that result), mostly crawler/probe-looking or stale paths; latest observed 404 was 2026-12-14 15:01 UTC. See plan section 19 for breakdown and caveats.
- Forminit: one Paintcoder Contact form; one known QA submission already cancelled; no real inquiry evidenced in the inbox read; zero form-health warnings/errors in the last 7 days.
- Search Console connector is connected to https://paintcoder.raybg.workers.dev/; last-28-day Search Analytics read returned zero rows. This is not proof of non-indexing. Property/sitemap/indexing coverage needs verification.
- No claim of confirmed real visitors, supporters or contributions is supported by these reads.

## Immediate next work
1. Verify the production public journey and current routes/assets in a browser/HTTP method that can reach the Worker; distinguish broken links from bot probes.
2. Verify canonical host, Search Console property, sitemap submission/download and indexing; check free Bing Webmaster setup if appropriate.
3. Ensure the existing single private contact path accepts questions, criticism, equipment offers, supplier introductions and practical expertise, then test end-to-end without leaving fake submissions.
4. Confirm owner-approved needs/specifications, acceptable used/refurbished alternatives and realistic sourcing/delivery constraints.
5. Run one small, evidence-based problem-led SEO/GEO content test; measure qualified offers and confirmed outcomes.

## Important owner constraints
- Owner lives in Isla de la Juventud, Cuba; VPN/geolocation may be misleading. Do not infer location from IP.
- About three hours of electricity per day, phone-first, an HP laptop usable only during electricity windows, and very slow internet. Android remains the primary device. Keep workflows light, resumable and mobile-friendly.
- Solo developer, zero budget, free tiers only; avoid card-required services and paid AI/ads/connectors.
- Owner values direct progress, no endless audits, no orphan PRs, deployment/log verification and documentation that lets another AI continue without asking for repeated context.

### Follow-up verification — 2026-12-15
- Search Console Sitemaps-table read also returned zero rows for the connected property; sitemap submission/indexing is unverified, not proven absent.
- Latest continuation commits: plan evidence 5ffef3419620c6ea8e98735afdf92e0eb5ae83aa; AGENTS handoff instruction 08e0a7c61a81c9fe587ebaf3dc894dbc2822dacb; this handoff file c5ff6898f2b8e5decdc75ab29b7a91a9fe7bae24.
- QA run #171 was still in progress; its early syntax, browser JS, deterministic Companion and Wrangler checks passed, but isolated HTTP smoke/build had not yet completed.
- Cloudflare plan build was running and AGENTS/handoff builds queued at last check. Latest observed 100% deployment remained befdfdfc-62d7-4c53-b9c3-1fab5074b26c, predating these commits. Verify queue completion and latest deployment before declaring this handoff fully deployed.



### Provider verification follow-up — 2026-12-14
- Public provider pages were rechecked for the existing /ways-to-help shortlist. Ogbesa explicitly lists home delivery to Isla de la Juventud and current EcoFlow listings/prices; ITG explicitly lists Cuba Express to the Isle at $8.99/lb, 10 lb minimum and two weekly air departures, with customs/home delivery variable by item and location. These are advertised terms, not an owner-specific quote or confirmed battery acceptance.
- Cubamax currently advertises a December 2026 Isla promotion from $3.99/lb up to 44 lb, but the public page did not expose complete terms or a verifiable next-flight schedule. The July weekly route is reported by third-party media and is not a verified current timetable.
- Cuballama's surfaced Isle delivery estimates (12–24 weeks on one route; 16–26 weeks on maritime Cubapack) and a no-home-delivery indication contradict broad “home delivery in all provinces” language. Its catalogue should not be presented as a confirmed door-to-door route to Nueva Gerona.
- DimeCuba's laptop page currently exposes no usable price and no Isle-specific confirmation; the previous $80 statement is withdrawn. Its general delivery policy does not prove coverage for Nueva Gerona. Crowley's page includes the Isle but is dated 2023, so current availability must be reconfirmed.
- English and Spanish ways-to-help copy has been corrected to distinguish current public listings from confirmed delivery. Full evidence, source URLs, caveats and the next validation step are recorded in section 20 of docs/PAINTCODER_EXPERIENCE_PLAN.md.
- No provider was contacted, no quote received, no purchase made and no shipment arranged. Do not imply otherwise.


### Copy correction after source review — 2026-12-14
- Follow-up copy pass removed remaining unverified descriptions of Cubamax as a confirmed direct-air route from English and Spanish link labels, directory bullets and FAQ text. The public December promotion remains described as a current promotion; the July 2026 weekly route remains attributed to third-party reporting, not a verified current timetable.

- Final live-page spot-check showed the English/Spanish route headings still sounded more certain than the evidence. They were changed to identify the Miami–Isle service as a reported route that still needs verification; final production recheck is required after this commit deploys.


### Latest provider-copy release — 2026-12-14 Cuba local / 2026-12-15 UTC
- The provider fact-check and corrections are closed in `docs/PAINTCODER_EXPERIENCE_PLAN.md` sections 20–21.
- Latest commits: `33fcef9ccac00730f79f5d0511b35e55133c908e` (provider corrections/evidence), `952f8a727ee2db8a98927058511286a332a9bd75` (Cubamax route wording qualification), and `838c106dd3c06e949236b4efb1cd816f65d3d7f7` (reported-route heading accuracy).
- All three Cloudflare Builds succeeded. Latest deployed Worker version `dacb8f9d-ac2d-4155-8c42-0de2b05dc22c` is at 100% (deployment `4bb0d6aa-e213-4c01-9dd7-e0c7f7abf081`).
- QA #177, #178 and #179 passed; IndexNow #23, #24 and #25 passed. Latest QA #179 included syntax, deterministic Companion, Wrangler, isolated local-D1 HTTP smoke and non-deploy build steps.
- Final live production fetch succeeded for English `/ways-to-help` and Spanish `/es/como-ayudar`; both now distinguish advertised offers from confirmed delivery. Open PR count is zero.
- No provider has been contacted and no quote, purchase or shipment exists. Prioritize written item-specific quotes from Ogbesa and ITG; keep battery eligibility, final landed cost and delivery to Nueva Gerona unconfirmed until the providers answer.


### Search Console diagnosis — 2026-12-15
- Windsor.ai has two connected Search Console properties: `https://paintcoder.raybg.workers.dev/` (the Paintcoder canonical host) and `sc-domain:bvelt.app` (a separate Bvelt property; do not attribute its metrics to Paintcoder).
- Paintcoder's property returned zero Search Analytics rows for the last 28 days and zero Sitemaps rows for the last 30 days. The connector trial allows only 30 days of history; older-range requests were rejected. Therefore sitemap submission/history and indexing are still unverified, not proven absent.
- The separate `bvelt.app` property returned 14 brand-query rows (one click, 14 impressions) during the same window. These are Bvelt-domain signals, not Paintcoder traffic.
- Next SEO action: verify sitemap submission and URL indexing directly in the Paintcoder Search Console property. Do not claim indexing or rankings from IndexNow workflow success; IndexNow sends notifications, not proof of indexing.


## Expanded practical support model — 2026-12-14

- Public invitation now welcomes all sincere help: food/groceries, clothing, work clothes, shoes, mobile-data top-ups, Nauta, router/Wi-Fi equipment, desktop PC, laptop, monitor, RAM, SSD/HDD, cables, peripherals, tools, advice, introductions, questions, corrections, criticism and sharing.
- Direct-local purchase is a first-class route: a supporter may pay a Cuba-based seller directly (including Zelle only when that seller confirms acceptance) while goods already in Cuba are delivered or collected locally. Verify stock, seller identity, recipient, final price, delivery and proof of purchase before payment.
- El Padrino Combos in Nueva Gerona publicly lists food combos, appliances, Zelle/USD/MLC and free delivery in Gerona/nearby areas. Independent lead, not a Paintcoder partner or endorsement. Confirm current terms and exact delivery.
- Mobile data is work-enabling. Public top-up options reviewed include Fonoma, Ogbesa and Ding. Promotions change frequently; compare final price, amount received, data allowance, validity and restrictions. Do not hard-code expiring offers.
- Exact brand/name “Inter6” could not be matched to a reliable official Cuba recharge page. Do not guess its URL or substitute another brand. Ask owner for exact URL/app before reviewing.
- Health-related details are sensitive. Do not publish medical/dental specifics without explicit approval of exact wording.
- Public copy must welcome any help without minimums or pressure; messages, visits, clicks and promises are not received contributions.


## Public support expansion release — 2026-12-15 UTC

- Commit `076a33eb22aaba85b1d01143313ea75b36ec3188` updated English and Spanish ways-to-help pages with a prominent any-help-welcome section: food, groceries, clothing, shoes, mobile data/Nauta, router, desktop PC, laptop, monitor, RAM, SSD/HDD, peripherals, tools, advice, introductions, criticism, questions and sharing.
- Added a local direct-purchase model and an independent El Padrino Combos listing for Nueva Gerona, clearly labelled as unendorsed and requiring confirmation of seller identity, stock, payment, delivery and receipt.
- Added live links to Fonoma, Ogbesa and Ding for top-ups; evergreen page copy avoids hard-coding expiring promotions. Inter6 could not be reliably identified; owner must provide the exact app/site link before it is added.
- QA #182 passed all steps: Worker/browser syntax, deterministic Companion tests, Wrangler validation, isolated local-D1 HTTP smoke tests and non-deploy Worker/static-asset build. IndexNow #26 succeeded. No open PRs.
- Cloudflare Build `ed681c2a-c570-46ff-b868-b66c39f5573d` succeeded; deployment `a0a3971b-20a0-4803-8c1f-adb66ba4fb2d` serves Worker version `5f27b029-52c9-4687-a33e-73012c4e0724` at 100%.
- Live production fetches confirmed the new expanded support section in both language pages. Follow-up commit 04a39436e6d0697565920791bac0d60340c3f936 aligned the English and Spanish hero copy with the expanded invitation; Cloudflare build 04dd14ed-392d-4c54-82de-0390aff1b9dc succeeded and deployment 0d78f0cd-67c2-46fb-86a0-770bce477842 serves Worker version 73004f9d-0682-4e73-b71d-0489686f27b3 at 100%. Live production fetches confirm both hero paragraphs.
- No local seller or top-up provider was contacted and no payment was made. Health/dental specifics remain unpublished pending approval of exact wording.


## 24. Donor segments and ethical conversion design — 2026-12-15

### What the research suggests
- **Affluent donors:** the 2025 Bank of America Study of Philanthropy reports that affluent donors most often choose causes based on personal values/beliefs (68%), interest in the issue (57%), firsthand experience (50%), recognizable/reputable organization (48%) and perceived need (47%). A 2026 TPI study reports high-net-worth clients most often cite impact (53%) and personal fulfilment (50%); common hesitations include uncertainty that a gift will be used wisely (24%) and lack of knowledge/connection to the cause (19%). Implication: do not assume wealth alone predicts generosity. Give evidence, direct options, clear boundaries, and a genuine account of how support helps. Do not pretend Paintcoder is a registered charity.
- **Very wealthy / billionaire philanthropy:** a 2026 analysis of Giving Pledge letters identifies self-expressed motives including impact, formative experiences and a sense of moral responsibility/stewardship. The letters are public self-presentations, not proof of private motives or a predictor that any billionaire will donate. Paintcoder should never build a plan around a hypothetical millionaire benefactor.
- **Retired and older adults:** a 2026 U.S. study of 5,509 older adults found that increases in sense of purpose were associated with charitable giving, with differences by financial-planning horizon. This does not mean retirees are uniformly wealthy, generous or easy to persuade. Never target age-related vulnerability, loneliness or financial insecurity. Make the same honest information available to every visitor.
- **Impulse buyers:** a 2024 systematic review of online impulse-buying research describes a broad set of interacting antecedents and contexts; it does not justify one magic trigger. Keep the interface easy to understand and low-friction for small voluntary actions, but require explicit confirmation for larger purchases, shipping or transfers. Do not use fake countdowns, scarcity, guilt, social-pressure cues or emotionally targeted nudges.
- **Trust:** existing meta-analysis and qualitative philanthropy studies both support the importance of trust and relationship quality. The practical response is not more persuasion copy; it is verifiable receipts, candid limitations, respectful conversation, privacy and consistency.

### Design consequences for Paintcoder
1. Show a concise first-person story and the real priorities; do not frame the owner as destitute or as a charity case.
2. Make all forms of support visible: cash, local food, clothes, shoes, mobile data, computing parts, full devices, energy, health/personal wellbeing, expertise, introductions and sharing.
3. Explain direct local purchase: a supporter may pay a seller in Cuba (including Zelle only if the seller confirms) for goods already on the island. This may be more reliable than international shipping.
4. Use separate states for cash received, goods received, services delivered and offers pending. Never add unfulfilled offers to a progress bar.
5. A public target is a promise about what will be tracked. Keep a first-stage target only with an itemized cost basis; never choose $10k/$20k or $1m just because a large number might attract attention. A long-term home aspiration is separate from an immediate support target and must not be presented as already costed or secured.
6. Give donors control: they can ask questions, decline, choose a small action or make a direct purchase without being pushed to complete a transaction.

### Additional research sources
- [2025 Bank of America Study of Philanthropy — affluent donor motivations](https://static1.squarespace.com/static/5d23cdc9a10ed400017d67a0/t/6949c4b0a6eb64318a060490/1766442160782/2025_BASPResearchReport_FINAL_ADA.pdf)
- [2026 TPI Study of the Philanthropic Conversation](https://tpi.org/executive-summary-2026-tpi-study-the-philanthropic-conversation/)
- [The Generosity of Billionaires (2026)](https://onlinelibrary.wiley.com/doi/10.1002/nvsm.70080)
- [Older adults, purpose and charitable giving (2026)](https://pubmed.ncbi.nlm.nih.gov/42386694/)
- [Impulse buying in the digital age — systematic review (2024)](https://onlinelibrary.wiley.com/doi/full/10.1002/cb.2360)
- [Trust and relationships in philanthropists' giving decisions (2024)](https://onlinelibrary.wiley.com/doi/full/10.1002/nvsm.1854)


## Latest verified continuation state — 2026-12-15 03:06 UTC

- Current main HEAD: 42f7043069adc7c608b3c6e72f5277b734142b99 (documentation closeout). Latest production code fix: b0b3b09936fe9d0421a4a62cf3c790c9888b8bcf — PR #33 merged. No open PRs.
- Fixed the bilingual journal archive redirect cycle. The Worker no longer rewrites /wall or /es/novedades to their .html assets, and both paths are removed from run_worker_first. Cloudflare Static Assets now serves the extensionless routes directly.
- GitHub QA #188: success, 33 tests passed, 0 failed; includes local HTTP smoke tests for both journal routes and the Companion contract. IndexNow #28: success.
- Production Cloudflare deployment: 0dca4043-e4f5-42db-b1a6-c79a459d615a; Worker version fef6fe8f-96a6-4e71-a0c0-56d7b3ce798c; 100% traffic. Active Worker issues: 0.
- Live production fetches confirm both archive pages now load with their intended English/Spanish content and canonical metadata.
- Google Search Console: /sitemap.xml is submitted and read successfully (status Correcto, 9 discovered pages, no errors/warnings). The page-indexing report is still processing; discovered pages are not confirmed indexed pages. IndexNow submission is a discovery notification, not proof of indexing.
- Contact flow: public EN/ES Forminit form is present; the only inbox item is the cancelled QA submission. Notification delivery succeeded; no real visitor enquiry has been confirmed.
- Next: recheck GSC indexing once processing completes; create an itemized, owner-confirmed budget before publishing any progress bar or changing the $2,000 planning reference. Inter6 remains unresolved until the owner supplies the exact app/site URL. Exact dental details remain private unless explicitly approved.


## Strategic direction adopted — 2026-12-15

The owner has delegated strategic judgment and asked for an ambitious, creative, multi-channel approach rather than a conservative single-channel campaign. Treat this as authorization to research, design and test legitimate growth strategies; it is not authorization to publish personal disclosures, spend money, contact people, make purchases, or send outreach without owner approval.

### North-star concept: 20,000 contributors / one shared opportunity
- Use “20,000 people, one shared opportunity” as a long-term campaign concept and aspirational community vision, not a forecast, achieved count, guaranteed outcome or current financial target.
- Explain the arithmetic honestly: 10,000 one-dollar contributions = $10,000; 20,000 = $20,000 before any fees, refunds, conversion costs or delivery expenses.
- Contributions need not be equal. A healthy support network can include small contributions, larger voluntary gifts, direct purchases of goods, services, expertise, introductions and opportunities.
- Do not publish a $10k/$20k progress bar until there is an owner-approved, itemized budget, clear period/scope, and a reliable way to count confirmed support. Do not make $1m a current fundraising target merely for attention.
- Separate immediate living/work needs from the longer-term home aspiration. Never imply $20k guarantees a finished house or a complete life transformation.

### Growth system: multiple engines, measured independently
1. **Search discovery (SEO/GEO):** publish genuinely useful, evidence-led pages around practical needs and questions that relevant people already search for (refurbished laptop suitability, portable power for low-power work, connectivity, equipment compatibility, delivery verification, and the owner's documented learning/build journey). Avoid doorway pages, keyword stuffing, copied content and claims that Paintcoder is a retailer or expert service.
2. **Community participation:** identify a small number of relevant maker, developer, Cuba/diaspora, refurbished-computing, solar/power and mutual-aid communities. Read rules first; contribute useful answers; disclose the personal project; share a link only when allowed and contextually relevant. No mass posting, unsolicited DMs or repeated promotional drops.
3. **Human distribution:** prepare a concise shareable project brief and media kit for voluntary sharing by friends, creators, newsletters, community moderators and aligned organizations. Ask permission before using names, logos, quotes or endorsements. No fabricated press coverage or implied partnerships.
4. **Professional allies and in-kind support:** approach refurbishers, repair technicians, IT professionals, connectivity providers, dentists/clinics, local suppliers and logistics providers with specific, respectful requests for a quote, donated item/service, discount or advice. No claim of partnership until accepted and documented.
5. **Direct local fulfilment:** where possible, let a supporter pay a verified Cuba-based seller directly for a specific item or food purchase already on the island. Confirm seller identity, stock, exact recipient, final price, payment method, delivery and receipt before payment. Paintcoder must not imply endorsement.
6. **Crypto and direct support:** keep supported assets/networks exact, explain irreversibility and custody risk, provide a manual fallback, and never treat a displayed wallet or copied address as proof of payment. Check legal/platform restrictions and practical conversion before promoting a route.
7. **Story and return visits:** publish authentic, owner-approved progress updates when something meaningful changes. Use a short, consistent format: what happened, evidence/state, why it matters, what remains, next step. Do not manufacture a posting schedule or emotional cliff-hangers.
8. **Referral and sharing loops:** make sharing easy with a concise canonical URL, accurate preview metadata and a downloadable/shareable summary. Measure share clicks only as intent; do not count them as people reached or contributions.
9. **Earned media and creator outreach:** prioritize relevant small creators, niche newsletters, podcasts and community publications over celebrity fantasies. Offer a factual story angle, transparent boundaries and easy verification. All outreach drafts require owner approval before sending.
10. **Opportunity conversion:** make it possible for a visitor to offer a job lead, freelance project, mentorship, used equipment, repair, dental service, food, clothes, shoes, data top-up or introduction—not just money.

### Audience approach
- Prioritize relevance and affinity, not inferred wealth or vulnerability: people already interested in practical mutual aid, independent builders, Cuba-related communities, technology access, refurbished equipment, power resilience, and personal maker journeys.
- English-first discovery with complete Spanish parity. Do not assume all English speakers are wealthy, all diaspora members can help, or retirees are easy targets.
- Do not target people based on sensitive traits, inferred financial status, loneliness, age-related vulnerability, health or personal hardship.
- Make one truthful page available to everyone; let visitors self-select what they can offer.

### Experiment protocol
- Run at most 1–2 meaningful acquisition experiments at a time so results can be interpreted and the owner is not overloaded.
- For every experiment record: hypothesis, audience/context, asset/page, distribution method, zero-cost requirement, owner approval needed, success measure, stop condition and evidence.
- Primary outcome metrics: qualified offers, useful introductions, completed services, goods actually received, confirmed financial support, and repeat voluntary supporters. Secondary metrics: qualified visits, contact starts and shares. Vanity metrics never substitute for outcomes.
- Use privacy-conscious aggregate measurement; no fingerprinting, invasive tracking, purchased traffic, fake engagement or scraping personal contact lists.
- If traffic is too low, report insufficient evidence rather than declaring a winner.

### Non-negotiable operating boundaries
- Ambitious means broad experimentation, strong execution and disciplined iteration—not “any means necessary.”
- Never use deception, fake testimonials, invented donor counts, false urgency/scarcity, coercion, guilt or targeting of private vulnerabilities; never spam, impersonate, hide affiliate relationships, evade platform rules, buy followers or fabricate press. Positive motivation and optional truthful recognition are allowed.
- Never contact a donor, creator, company, supplier, clinic, community moderator or media outlet; publish new personal information; change a fundraising target; or make a purchase without explicit owner approval.
- Preserve donor and visitor privacy. Paintcoder is a personal support initiative, not a registered charity; do not imply tax deductibility or NGO status.
- Confirm Cuba-specific sanctions, payment-provider terms, customs, shipping and battery restrictions before promoting a transaction route. Never promise delivery based only on a public catalogue.
- The exact dental condition remains private. A neutral mention of postponed dental care also requires owner approval before publication.

### Immediate execution order
1. Finish owner admin onboarding and test the publishing workflow privately; no public posts without approval.
2. Create an owner-approved, itemized priority budget with local/direct purchase options and confirmed vs unknown costs. Include food, clothing, shoes, mobile data, computer, router, energy, dental care (only at approved public-detail level), and housing as a separately costed long-term objective.
3. Build the shareable one-page project brief and media kit in EN/ES, using only verified facts and approved photos.
4. Select the first two zero-cost tests: one search-led useful page and one carefully chosen community/ally outreach pilot. Draft first; owner approves before distribution.
5. Verify analytics and Search Console data collection before judging acquisition performance.
6. Review results, stop ineffective channels, and scale only what produces qualified, respectful, completed support.

This strategy is a direction and experiment backlog, not evidence that any audience, donor, partner, conversion rate or outcome already exists.


## 26. Owner clarification and next strategy — 2026-12-15

The owner clarified that Paintcoder should communicate a universal, ordinary human aspiration: a stable home, family, food, clothing, health, meaningful work and dignity. The owner is not asking to be portrayed as a charity case or rescued; he chose a collaborative route toward goals shared by many people. The experience must show agency, honest circumstances and an open invitation to participate.

### Required experience
- First screen should explain who, what, why and how to participate within 10–20 seconds.
- Use a self-directed short story path: story preview → why practical needs matter → choose a way to help → see evidence/updates.
- Visitors should not be trapped, forced into chat, pressured or guilted. No forced modal, countdown, exit trap, fake urgency or fake social proof.
- Keep the primary financial-support route easy to reach while making goods, services, advice, introductions, opportunities and sharing equally understandable.
- A 30-second story is a design hypothesis to test, not a guaranteed conversion formula.

### Autonomous but personal contact
- The owner's personal reply is valuable and trust-building, but electricity, bandwidth, Android-first use and limited availability require automation support.
- Deterministic bilingual answers should handle stable FAQs and navigation without AI. AI may retrieve approved facts, translate, classify, summarize, detect spam and draft replies.
- Routine low-risk factual answers may be automated only when grounded in approved current facts. Personal, financial, health, shipping, high-value or ambiguous matters should be queued for owner review.
- Never send a message pretending to be the owner or auto-publish personal statements. Do not promise instant or 24/7 replies.
- Keep one private inbox, compact batched digests, low-data mobile workflow, static fallback, rate limits and budget controls. No raw-message logs or visitor profiling.

### Open-ended discovery and unconventional tech
Explore multiple roles for APIs, AI and platforms rather than treating them only as standard marketing channels. Candidate hypotheses include:
- Public machine-readable fact summary, JSON-LD, OG metadata, RSS/Atom, citeable progress feed, canonical/hreflang, sitemap and IndexNow.
- One approved update repurposed into EN/ES web story, plain-text share/email excerpt, low-weight image card, newsletter/media brief and structured summary; AI transforms approved facts, never invents claims.
- Search/AI answer discovery, topic communities, Reddit/forums, build-in-public/GitHub-safe artifacts, newsletters, small creators, diaspora/community publications, maker directories, visual discovery, optional still/subtitle-first video, and permission-based QR/print distribution.
- Browser/API research to find public community rules, editorial submission criteria, supplier catalogues and delivery facts; never harvest private contacts or auto-message.
- AI for question clustering, multilingual search intent, fact-check checklists, duplicate detection, accessibility, alt-text drafts, link checks, compression and owner inbox triage.
- Cloudflare cache/static fallback and CI for bilingual parity, links and freshness. Use only maintainable free/no-card services.
- Participation formats: one useful thing, need-to-capability cards, public non-sensitive open questions, verified progress receipts, direct local purchase, repair/sourcing/service/job introductions.

All are hypotheses, not proof of audience demand. Test one or two at a time; document cost, audience fit, risks, smallest test, outcome and stop/scale criteria. No individual targeting or sensitive profiling. Make the same information available to everyone and let visitors self-select.

### Next execution order
1. Audit first-screen EN/ES story and visitor path against the 30-second story hypothesis.
2. Audit Companion/contact behavior and specify autonomous-vs-owner response boundaries and batched digest.
3. Verify missing/present share/discovery infrastructure (OG, structured data, feeds, canonical/hreflang, sitemap, IndexNow).
4. Prepare an owner-approved bilingual media kit and low-bandwidth share version; drafts only until approval.
5. Choose one search-led resource and one community/ally pilot; obtain owner approval before external distribution.
6. Finish an owner-confirmed itemized budget before setting a new public goal or progress bar.

No outreach, purchases, personal disclosures, public media-kit release or owner-voice messages are authorized by this strategy alone.


### Current implementation slice — PR #36
- Branch: experience/universal-life-hero; PR #36 targets main.
- Implements the universal-life hero in both languages, the deterministic Companion ways-to-participate route, human-vs-automation wording, grounded AI guardrails, and corrected machine-readable public facts.
- Corrected a material llms.txt inconsistency: it previously mentioned USDC, while the public site supports only BTC native and USDT BEP-20.
- Added regression coverage for EN/ES hero copy, ways intent/navigation, personal reply expectations and machine-readable wallet routes.
- PR #36 merged as `53fe7d11bf364e1bd30408540df96e87b044da01`; GitHub QA #202 passed all steps, including isolated local-D1 HTTP smoke tests and non-deploy build; IndexNow #29 succeeded. No open PRs.
- Production is verified. Cloudflare Build ID `35dbb4d8-2630-4567-b848-5f29a5f9b5dc` completed successfully. Code release version 140 (`e1c4ea01-437b-42f7-9acb-66f5e7448b71`) and follow-up documentation version 141 (`bbc7df3c-c6f0-4ba2-9e28-0318b1a41a2f`) are active at 100%; latest deployment ID at this check was `ffbb6723-2809-41e9-b19b-30c5749ff45c`.
- Version 141 retains production D1 `f65c5f13-5bf7-411f-9521-53489b583d71` and ASSETS. Live EN/ES hero, meta/OG descriptions, visitor paths, Companion JS/knowledge and llms.txt were fetched and verified. Companion explains voluntary participation and that Rainer replies personally when available; stale USDC guidance is gone.
- IndexNow #29 succeeded. No open PRs.


## 27. External channel screen — 2026-12-15
- Give2Cuba is a possible exploratory contact because it publicly lists direct basic-needs support, support for independent Cuban artists/media workers and donor-directed grants for projects. It has not confirmed eligibility for Paintcoder, a software-work setup or delivery to Nueva Gerona. Ask only with owner approval.
- Cuba Compassion Project prioritizes extreme-poverty and urgent humanitarian cases. This is not a fit for portraying Paintcoder as a charity case; do not apply by exaggerating hardship.
- JustUsedTech's laptop/mentorship programme is aimed at underserved youth aged 18–35 and its current operations are US/Nigeria; the owner is 36 and in Cuba, so no direct eligibility is established.
- ERA does not accept individual computer requests for shipment outside Canada. Do not submit an ineligible request.
- Proclaim Cuba and CMRC laptop programmes are church/pastor/seminary/school focused; no individual route confirmed.
- Reddit rules vary by subreddit; read each rule set before posting. No mass cross-posting.
- Hacker News Show HN is not a fundraiser channel and its guidelines prohibit AI-written/AI-edited submissions; reserve it for a substantive Bvelt/technical artifact authored by the owner, only if he can participate.
- Sources and rationale are recorded in experience plan section 27. No outreach, application, partnership or purchase has occurred.


## 28. Media kit and contact status — 2026-12-15
- Internal bilingual media kit draft is in docs/PAINTCODER_MEDIA_KIT_DRAFT.md (commit e05504a68bae28458b2ab68ad4ca3898696bbfca). It is not public or approved for outreach. It contains short/long EN/ES copy, support routes, story angles, facts, photo permissions and owner review checklist.
- Forminit has one active V1 public Paintcoder Contact form (ujh1gi1e8xa), no uploads and no allowed-domain restriction. Last 7 days: zero health warnings/errors; one QA test submission ("Hola") is cancelled, not a real inquiry. Owner notification email succeeded.
- No visitor-facing auto-acknowledgement or automatic personal reply is evidenced in current Forminit activity; the form has a workflow but no workflow runs. Companion covers FAQs; personal matters go to the owner through the existing form. Do not create another inbox or auto-impersonate Rainer.
- Potential next step after owner review: inspect whether Forminit's existing free workflow can send a neutral receipt acknowledgement and/or a compact owner digest. Do not change allowed_domains on the live form without owner approval.
- No media kit outreach, application, partnership request or personal message has been sent.


## 29. Social distribution activation — 2026-12-15
- Owner explicitly authorized autonomous publishing on the connected Facebook Page "Things I Think" for Paintcoder, and clarified that his Facebook groups are small-business communities originally joined for Bvelt prospects. Treat those groups as potentially relevant audiences for both Paintcoder support/opportunities and Bvelt customer discovery, but do not assume members' individual wealth or ability/willingness to help.
- Facebook organic connector confirmed Page account ID 847820485088678 ("Things I Think") and supported Page feed publishing. Published the first bilingual EN/ES Paintcoder introduction with a link to https://paintcoder.raybg.workers.dev/. Facebook post ID: 847820485088678_122156780349160573. It clearly states Paintcoder is a personal initiative, not a registered charity, and offers multiple voluntary participation routes.
- Pinterest organic connector inspection found public board "Paintcoder — Practical Help in Cuba" (board ID 677721512615894651), 3 existing Pins, and a connected account whose configured connector identifier is "rainerblanco". Account metadata reports account type PINNER, 9 boards and 1 follower. The profile website field currently points to http://tutieasy.com/; review and correct profile identity/link before scaling. Other unrelated boards exist; keep Paintcoder content only on the dedicated Paintcoder board.
- Published a Paintcoder Pin using the existing public site OG image, linking to the production website. Pin ID 677721443979261245; URL https://www.pinterest.com/pin/677721443979261245/. The first attempt with the numeric account ID failed; retry using configured account key "rainerblanco" succeeded.
- Current connector actions expose Facebook Page publishing but no group-listing or group-posting action. Meta's Groups API no longer supports third-party group publishing; group distribution therefore requires owner-led/manual sharing through the Facebook app, subject to each group's rules. Do not automate browser clicks or mass-post. No group memberships have been enumerated and no group posts have been made.
- Strategy: treat small-business groups as dual-purpose, context-sensitive communities. For Bvelt, contribute practical business insight and relevant product value; for Paintcoder, share the personal story only where personal stories/support or remote-work opportunities are welcome. Do not use a single fundraiser-style post in every group, and never infer members' wealth from group membership.
- Continue measuring reach, clicks, meaningful replies, referrals, actual opportunities and confirmed material support separately. Do not equate impressions, followers, likes, pending offers or link clicks with contributions.


## 30. Historical social publishing record — superseded schedule
- Owner reiterated that Paintcoder must continue publishing, with a minimum target of five new social publications each night before sleep. This is separate from the website's chronological Journey archive: the site should only receive meaningful verified updates, while external social distribution can use a planned editorial cadence.
- Created an enabled daily automation targeting approximately 19:00 America/Havana. It aims for five total new publications per run: 2 distinct Facebook Page posts and 3 distinct Pinterest Pins. Timing is flexible, not an exact-time guarantee. It must report actual successful counts and IDs/URLs; platform failures or lack of appropriate assets must be reported rather than hidden. No publication should be claimed without connector confirmation.
- Automation uses only the explicitly authorized Facebook Page "Things I Think" (account 847820485088678) and the dedicated Pinterest board "Paintcoder — Practical Help in Cuba" (account alias rainerblanco; board 677721512615894651). No Facebook groups are included; group posting remains owner-led and rule-specific. Do not change profile identity, account website or other settings.
- First five-post batch published and connector-confirmed:
  - Facebook post 847820485088678_122156781147160573 — practical essentials: food, clothes, shoes, connectivity, electricity and tools; bilingual.
  - Facebook post 847820485088678_122156781165160573 — professional connections, remote opportunities and honest skill-level framing; bilingual.
  - Pinterest Pin 677721443979261298 — learning software development from a phone in Cuba; image assets/photos/05-phone.jpg; https://www.pinterest.com/pin/677721443979261298/
  - Pinterest Pin 677721443979261300 — house painting and a more stable future; image assets/photos/02-interior-scaffold.jpg; https://www.pinterest.com/pin/677721443979261300/
  - Pinterest Pin 677721443979261301 — everyday foundations of a stable life; image assets/photos/01-stone-floor.jpg; https://www.pinterest.com/pin/677721443979261301/
- The Pinterest board had 4 Pins before this batch and now has 7. The three new Pins use distinct public site images; existing Pin imagery had some repetition, so continue avoiding duplicate images and repeated copy.
- Pinterest account metadata still shows account type PINNER and profile website http://tutieasy.com/, which does not match Paintcoder. Do not change it without explicit owner approval; resolve the identity/link mismatch before scaling profile-level promotion.
- The first routine's editorial mix explicitly includes food, clothing, shoes, home/stability, work, software learning, connectivity, electricity, equipment, advice, introductions, remote opportunities and sharing. Keep dignity and agency central; Paintcoder is a personal initiative, not a registered charity. No invented outcomes, prices, supporters, urgency, or donation claims.
- Current channel limits: connected organic publishing is confirmed for Facebook Page and Pinterest. Facebook groups have no supported connector action and must not be mass-posted. No connected Instagram/LinkedIn/TikTok publishing account was confirmed in this check. Five nightly publications are a target, not a claim that all future runs have succeeded; inspect run results and platform IDs each day.
- Latest repository QA check at the time of this update: Paintcoder QA run 49460762847 completed successfully on commit 0744a7d4c8c299b28689cc986cc70acefc3f807e. This verifies that docs-only commit's QA workflow, not a new Cloudflare deployment or production change.

## 31. Operational follow-up — 2026-12-15

### Historical publishing automation snapshot (superseded by latest channel state)
- Automation ID: `6b20be78898c81919a4cbfa701bfc4cf`; title: "Publicar Paintcoder cada noche"; enabled and active.
- Schedule: daily, flexible target 19:00 America/Havana. Next scheduled run reported as 2026-12-15 19:00 -05:00. No completed run was recorded at the time of this check (`last_run_time: null`); therefore the first five-post batch is a separately confirmed manual execution, not proof that the automation has run.
- The automation targets 2 Facebook Page posts and 3 Pinterest Pins per run. Verify the first scheduled run's recorded outcome and actual platform IDs before treating recurring execution as operational.
- The account's task automation is not a guarantee of exact timing or successful publication. Record actual success counts and any shortfall.

### Forminit inbox recheck
- Form `ujh1gi1e8xa` (Paintcoder Contact) remains active, public, V1, no file uploads, timezone UTC, and `allowed_domains: []` (no domain restriction). Owner can edit settings. Do not restrict allowed domains without owner approval and origin verification.
- Inbox read on 2026-12-15 returned exactly one submission: the known QA message "Hola", submitted 2026-12-14, status `cancelled`, already seen. No real inquiry or offer is evidenced by the current inbox.
- Analytics for 2026-11-16 through 2026-12-15 also show one total submission. This is not a qualified lead, donation or support outcome.
- The current connector exposes form/inbox management but no evidence of a configured visitor receipt acknowledgement or automated personal reply. Keep the single inbox; do not impersonate the owner. Next safe investigation: inspect the existing Forminit workflow's actual configuration/free-tier capabilities in its dashboard or integration path, then implement only a neutral factual receipt notice if supported without paid services.
- Do not send test submissions that create fake inbox activity unless explicitly needed and clearly cancelled/labelled.

### Repository / CI state
- Latest main commit observed: `ff71c0b02c4b936b40c67f4c963be6ca0dcda5a3`.
- Paintcoder QA run #216 (`49461775911`) completed successfully on that commit.
- Open PR count: zero.
- These are docs-only changes. No new Cloudflare deployment or production behavior change was verified in this check.

### Next execution priority
1. Confirm the first scheduled publishing automation run and its five actual posts (or precise shortfall).
2. Investigate the existing Forminit workflow for a neutral receipt acknowledgement without creating a second inbox or auto-sending owner-voice messages.
3. Continue the owner-approved itemized needs budget, including food, clothing, shoes, connectivity, energy and equipment, with confirmed local prices and delivery caveats.


## 32. Nightly schedule correction and editorial outreach research — 2026-12-15

### Publishing schedule correction
- Owner clarified the five-publication target is for the night, before sleep. The active automation was moved from a flexible 19:00 America/Havana target to a flexible 23:00 America/Havana target.
- Automation ID remains `6b20be78898c81919a4cbfa701bfc4cf`; update call confirmed success. Next run reported as 2026-12-15 23:00 -05:00. No execution has yet been recorded as of this update.
- The automation still targets 2 distinct Facebook Page posts and 3 distinct Pinterest Pins, 5 total. This is a target; actual published count must be verified from run output and connector IDs. Do not claim the nightly run succeeded until then.
- Keep Facebook Page and dedicated Pinterest board as authorized channels. No group publishing, account profile edits or new external outreach was authorized by the schedule change.

### Independent publication research
- The Conversationalist: current submissions page describes a global, outside-US-focused, independent nonprofit publication emphasizing firsthand lived experience, political/opinionated/global journalism, and pays $1/word. It does not accept AI-generated writing or marketing/sponsored content. Rolling submissions include Soapbox (max 1,000 words) and Old Friends (max 1,500 words). Potential fit only if the owner independently authors the piece and the angle genuinely matches its editorial scope. No pitch sent.
  - Guidelines: https://conversationalist.org/submissions-guidelines/
- Longreads: accepts nonfiction pitches from writers worldwide. Personal essays are considered only as completed drafts and currently pay $500; reported features start at $0.50/word. It explicitly rejects any pitch/submission written or edited using generative AI. Potential fit for a deeply reported or personal technology-and-humanity story, but the owner must write and edit it without AI assistance under the stated policy. No submission sent.
  - Guidelines: https://longreads.com/submissions/
- Open Secrets Magazine: current November 2026 call accepts original 1,000–2,500-word personal essays from subscribers anywhere in the world; free or paid subscription is accepted, and the current deadline is January 31, 2027 (subject to early closure). It explicitly prohibits generative AI writing in any part of the essay and requires the essay to remain unpublished before submission. The call pays for selected essays (see current call); investigate exact rate and subscription terms before deciding. No submission sent.
  - Guidelines: https://opensecretsmagazine.com/p/writing-guidelines-personal-essays-open-secrets
- Periódico Cubano accepts reader contributions, including chronicles, commentary and photo reports, and allows real name, anonymity or pseudonym. However, submissions are unpaid and the author grants distribution rights; therefore treat it as optional visibility, not an income channel. No submission sent.
  - Guidelines: https://www.periodicocubano.com/colabora-con-nosotros/
- Editorial ethics: do not submit AI-written or AI-edited material to outlets whose guidelines prohibit it. Assistant may help identify outlets and discuss story angles, but the owner's personal essay must remain his own writing where required. Never submit or contact an editor without owner approval.
- Best near-term opportunities to investigate further: The Conversationalist and Longreads for paid work, with Open Secrets as a possible paid personal essay if the owner independently writes it and accepts the subscriber/exclusivity conditions. Periódico Cubano is a no-fee visibility option only.
- No editorial pitch, article, application, message, subscription or external contact has been sent or purchased.

## 33. Earned-media and paid-writing research — 2026-12-15

Research-only shortlist; no pitch, email, form or outreach has been sent.

### Best candidate: Tradewinds Brief
- Current submission page says it accepts on-the-ground reporting, personal essays, photography and analysis from contributors across the Caribbean, Africa and the diaspora. It explicitly seeks underreported stories from the region and pays for accepted work; rates are discussed before assignment.
- Submission requirements: two-sentence pitch, full piece or substantial draft, short author note including location/relationship to story, and rate expectation if any. It says it responds within two weeks.
- Potential angle (hypothesis, not approved): a first-person reported piece about what it takes to build digital work from Nueva Gerona while navigating constrained electricity/connectivity, grounded in practical observations rather than a fundraising appeal. Owner must supply the authentic voice, factual details and any original reporting; do not fabricate a journalist identity or claim expertise not held.
- Official guidelines: https://tradewindsbrief.com/about/submit/
- This is the strongest current candidate because it offers both a relevant editorial format and potential paid work, but acceptance, rates and suitability are not guaranteed.

### Secondary candidate: Despierta Cuba
- Contact page invites collaboration proposals, topic ideas, first-hand testimony and opinion columns. It states a small team aims to respond within 48–72 business hours.
- No contributor payment terms were found on the inspected page; treat it as visibility/community reach, not income.
- Potential angle: a concise first-person column on learning software development while working in another trade, with practical lessons about access to digital work in Cuba. Avoid political framing unless the owner explicitly chooses it.
- Official page: https://despiertacuba.com/contacto-y-soporte/

### Lower-priority candidate: Periódico Cubano
- It accepts reader contributions including articles, chronicles, commentary, photo reports and videos; requests unpublished work, up to three pages, preferably with evidence.
- It explicitly states reader contributions are unpaid and distribution rights are ceded to the publication. Consider only if the owner values reach more than compensation and agrees to those terms.
- Official guidelines: https://www.periodicocubano.com/colabora-con-nosotros/

### Not suitable for AI-assisted submission: Ojalá
- Its pitch guidelines explicitly say it does not publish work written, translated or edited using AI. Do not submit an AI-drafted or AI-edited piece there. The owner could independently write and submit in his own words if he wants, without AI involvement.
- Official guidelines: https://ojalaweb.squarespace.com/pitch-en

### Decision
- Prepare (but do not send) a short owner-voice outline for Tradewinds Brief first. Ask the owner to supply or approve the exact lived details and write/approve the final piece. No outreach is authorized by this research.
- Keep Despierta Cuba as a possible second outlet. Do not spend time on unpaid syndication until the paid-writing candidate is assessed.
- Never describe a media pitch as an application, partnership, accepted commission or promised payment until the outlet confirms it.

### Cloudflare / QA note
- Cloudflare architecture read at 2026-12-15 12:35 UTC observed Worker `paintcoder` deployment `a8bfe06a-3e77-4ba8-9083-b8daaadeed40`, version `8d3174d8-c673-4d16-a7e5-907ac1336d4f` at 100%. This deployment predates the docs-only commit `39c91f0523a7ddb90e3fe651105bcd7286d3295d`; do not attribute it to that commit.
- QA run #217 (`49541187849`) for commit `39c91f0523a7ddb90e3fe651105bcd7286d3295d` was still in progress at the last check. Recheck before declaring it passed.

### Independent verification addendum
- The Conversationalist's current official guidelines confirm a $1/word rate and explicitly exclude AI-generated writing, marketing/sponsored content, and shallow feel-good stories. Its editorial remit is political, feminist, global and solutions-centered, with a strong emphasis on firsthand experience outside the US. It may be a fit only if the owner's independently authored story genuinely meets that remit; do not force a fit or use AI to write the submission. https://conversationalist.org/submissions-guidelines/
- Longreads' current guidelines confirm $500 for completed personal essays, starting rates of $0.50/word for reported features, and $350 for reading lists. It explicitly rejects any pitch or submission written or edited using generative AI. Personal essays must be fully drafted before submission. This is not an AI-assisted writing target; only consider it if the owner independently writes the piece without AI. https://longreads.com/submissions/
- Open Secrets' November 2026 call confirms a $50 payment for general essays after finalization, paid via Venmo, Zelle or PayPal; free or paid subscribers anywhere in the world may submit one unpublished exclusive essay of 1,000–2,500 words by January 31, 2027, unless the call closes earlier. It prohibits AI-written content. Payment accessibility from Cuba through those services is unverified, and the publication seeks deeply personal stories about topics people were taught to keep secret; do not pursue unless the owner independently wants that editorial exposure and the payment method is viable. https://opensecretsmagazine.com/p/writing-guidelines-personal-essays-open-secrets
- The three outlets above were researched independently of the Tradewinds Brief/Despierta Cuba shortlist. No pitch or submission has been sent. A payment rate is not an offer of work or guaranteed income.
- QA #217 for commit `39c91f0523a7ddb90e3fe651105bcd7286d3295d` completed successfully. QA #218 for commit `9d6752b80b1fc41faf3e20f68dad9842d364542a` was in progress at the last read. The newest commit `d43a2b2c98765e21fc991c9e780d7f6f53833c61` had not yet appeared in the Actions run list when checked. Recheck CI before declaring the newest documentation changes verified.

## 34. Follow-up continuation — publishing schedule, channel signals and next media targets — 2026-12-15

### Nightly publishing schedule correction
- The Paintcoder publishing automation (`6b20be78898c81919a4cbfa701bfc4cf`) was inspected after creation. Its stored next-run time initially appeared as 23:00 America/Havana, not the intended evening target.
- Updated the existing automation schedule with an explicit local DTSTART of 19:00 America/Havana and daily RRULE. Update succeeded; the tool now reports next run `2026-12-15T19:00:00-05:00`, enabled/active, flexible timing.
- No automatic run has yet been recorded (`last_run_time: null`). The first scheduled execution must be verified for actual post IDs and count. Five previously published items were manually confirmed; they are not evidence of recurring automation success.
- The automation target remains 2 distinct Facebook Page posts + 3 distinct Pinterest Pins per nightly run. Do not call it guaranteed delivery.

### Early channel measurement (connector read, 2026-12-15)
- Facebook Page `Things I Think`, last-7-days pull: connector returned daily page rows and three individual post rows from 2026-12-14. Page impressions row showed 20; the three post rows showed 3, 5 and 6 impressions respectively, with zero comments/shares in those rows. These rows did not include the latest bilingual launch post IDs, so do not treat them as a complete read of all new posts or as proof of total reach. More observations needed.
- Pinterest account `rainerblanco`: account follower count returned as 1. The Paintcoder board's returned Pins showed 0 impressions, outbound clicks and saves in the current connector data. The overall Pinterest pull included many unrelated boards; isolate the Paintcoder board for future analysis. Treat current performance as no measurable traction yet, not proof that nobody saw the Pins.
- Google Search Console property `https://paintcoder.raybg.workers.dev/`, last-28-days request returned only one daily row (2026-12-13) with 0 clicks and 0 impressions. Coverage is insufficient to claim zero traffic across the entire 28-day period. Re-query with page/query dimensions and inspect the exact date coverage before decisions.
- Strategic implication: continue consistent distribution, but improve discovery and referral pathways; do not increase volume or open new platforms solely because current reach is low. Track qualified conversations, outbound visits, shares, saves, offers and verified support, not impressions alone.

### New editorial opportunities researched (no outreach sent)
- Tradewinds Brief: official page accepts Caribbean/African/diaspora reporting, first-person diaspora essays, photography and analysis. It says accepted work is paid, rates are agreed before assignment, and it responds to all contributors within two weeks. Requires a two-sentence pitch, full/substantial draft, short author/location note, and rate expectation if any. Best current fit for a first-person, fact-grounded story about building digital work from Nueva Gerona amid limited power/connectivity; this must not be a disguised press release or fundraising appeal. Suitability and pay are not guaranteed.
  - https://tradewindsbrief.com/about/submit/
- Cuba Counterpoints: accepts unsolicited creative nonfiction and essays by Cuban/Cuban-American authors or work engaging Cuba themes; unpublished-in-English requirement; features generally 1,000–1,500 words; compensation is uncertain and contingent on funding. Could offer targeted visibility, not a dependable income route.
  - https://cubacounterpoints.com/submission-guidelines.html
- Moko: accepts Caribbean/diaspora essays and visual work, but is volunteer-run and explicitly cannot pay contributors currently; unpublished-work and rights terms apply. Low priority unless owner values reach more than payment.
  - https://mokomagazine.org/submit/
- Periódico Cubano: accepts reader chronicles, commentary and photo reports; unpaid, unpublished work requested, distribution rights ceded. Visibility-only option.
  - https://www.periodicocubano.com/colabora-con-nosotros/
- No pitch, submission, subscription, email or external contact has been sent. The owner must supply and approve the personal voice, facts, images and final text; follow each outlet's AI policy.

### Repository and deployment verification
- Latest main commit at this check: `efe58307f39a9e08decb674b35d7ccac6e5598a8`.
- QA run #49541392542 completed successfully for that commit.
- No open PRs were verified in this specific check due a GitHub API fetch failure; previous state was zero open PRs. Recheck before claiming current count.
- Cloudflare Worker `paintcoder` remains on the previously observed 100% version; latest changes in this sequence are documentation-only and did not require deployment. Do not claim a new deployment.

### Next execution order
1. Verify the 19:00 local automation's first run; count only confirmed publications and capture IDs/URLs.
2. Prepare a private owner-voice outline for Tradewinds Brief; do not send. Owner supplies/approves the actual essay and rate expectations.
3. Re-run Search Console with exact date coverage and page/query dimensions; compare social links/referrals only where measured.
4. Continue the itemized needs inventory and budget without fabricated prices: food, clothing, shoes, connectivity, electricity, equipment, local transport and housing/stability. For every item, mark compatibility, local availability, price source/date, delivery route and unknowns.
5. Inspect Companion/admin production behavior and Forminit workflow configuration only through available read-only evidence; current Forminit connector exposes activity/inbox but no workflow editor, and there are no workflow runs. Do not create another inbox or auto-reply as the owner.

## 35. Direct-purchase routes for everyday needs in Isla de la Juventud — 2026-12-15

Research objective: make it possible for a supporter to purchase food/essentials or local goods directly, rather than requiring every form of help to be a cash transfer. These are leads, not partnerships or endorsements; stock, prices, payment acceptance and last-mile delivery must be reconfirmed before any public recommendation or purchase.

### Strongest international direct-purchase route: Supermarket23
- Official help center says it delivers to Isla de la Juventud within a maximum of 1 day after order approval.
- Published delivery fee for Isla de la Juventud: USD 7.52, paid at checkout with the order; recipient should not pay on delivery. Delivery window is 08:00–20:00, Monday–Sunday.
- Published payment methods: Visa and Mastercard (USD/EUR/CAD card currencies) and gift cards of USD 50, 100 or 150. Its help page says gift cards can be shared with family/friends in Cuba so they can make their own purchases.
- This is currently the clearest route found for a supporter outside Cuba to buy goods directly for delivery to the owner, subject to live checkout confirming the Nueva Gerona address and current stock. No order or gift card has been purchased.
- Official delivery zones: https://help.supermarket23.com/hc/en-us/articles/27257655367195-Delivery-Zones-and-Times
- Official fees: https://help.supermarket23.com/hc/en-us/articles/27257710954139-Shipping-Hours-and-Costs
- Official payment methods: https://help.supermarket23.com/hc/en-us/articles/27256721082395-Payment-Options
- Store: https://www.supermarket23.com/

### Local direct-purchase leads
- ISLA EXPRESS (Tiendly): local Isla de la Juventud shop with 47 products; its catalog currently shows food, hygiene and household essentials, e.g. a basic combo listed at USD 65 with pantry goods, eggs, chicken, oil, detergent and soap. Public profile lists payment as cash USD only, phone/WhatsApp +53 5 9498662 and 59544359, and no reviews yet. It advertises delivery to the recipient's door, but the delivery fee and exact coverage/checkout method are not stated clearly. Good candidate for a local trusted-person purchase; not a confirmed remote payment route.
  - Store: https://www.tiendly.link/islaexpress
  - Example combo: https://islaexpress.tiendly.link/p/combo-basico
- Universal Boutique (Tiendly): Nueva Gerona shop listing 50 products in 7 categories, including 3 clothing/footwear listings, plus food, appliances, bicycles and furniture. Contact +53 5 5799908; WhatsApp ordering is advertised. No reviews are present and payment/delivery terms for a specific item are not confirmed. Possible route for clothing/shoes after confirming exact sizes, item, stock, delivery and payment with the seller.
  - Store: https://www.tiendly.link/universalboutique
- Imperio S.A: online menu at Vía sin nombre, Nueva Gerona, says it delivers across Isla de la Juventud, with delivery potentially up to 24 hours. Menu shows prices for food, grains, cleaning and other goods. Payment terms are not stated in the inspected pages, and some product descriptions are inconsistent with product names; require direct confirmation of item, stock, final total and payment method before any purchase.
  - Store: https://imperio-shop.ola.click/
- El Mercadillo: local grocery/bodegón at Calle 49 entre 32 y 34, #3219, Nueva Gerona. Its listing says home delivery and pickup are available, and shows seven reviews averaging 5.0. Phone/WhatsApp +53 5 5814583. Useful local fallback; international payment is not documented.
  - Listing: https://elyerromenu.com/b/el-mercadillo/info
- Supermarket23 is currently the better-supported international route for food/essentials. For clothing/footwear, Universal Boutique is a local lead but not yet a verified purchasing route.

### Exclusions and cautions
- YALA's official FAQ explicitly excludes Isla de la Juventud from its clothing delivery area; do not recommend it for this user.
  - https://yala-tienda.com/faqs/
- Do not recommend EnviosCuba as active; it stopped taking new orders in June 2026, as reported by AP.
  - https://apnews.com/article/eeeefe6e886f9d113de06507425fbfee
- Do not publish a direct-buy link on Paintcoder as an official partner, affiliate or guaranteed delivery route. A supporter should confirm checkout eligibility and contact the owner before purchasing.
- Do not expose the owner's private address in public. Provide delivery address only privately to a verified seller after owner approval.
- Do not collect or store supporter card details, identity documents, or sensitive payment information.

### Next step
- Build a private itemized essentials shortlist: food/household first (possible direct order through Supermarket23), then clothing/shoes through a local seller after confirming sizes and stock, followed by internet/data and power/equipment. Record current product link, price/date, delivery fee, payment method, stock status and owner-confirmed compatibility. No public price target until this list is verified.


## 36. Launch conversion audit and direct grocery route — 2026-12-15

### Public-site verification
- Production checks confirmed the English and Spanish homepages, English and Spanish help pages, updates pages and transparency pages are served. The live sitemap lists 10 canonical URLs; `llms.txt` includes the public English/Spanish help routes and approved facts. `robots.txt` permits OAI-SearchBot and blocks GPTBot; this distinguishes search discovery from model-training crawling.
- The Spanish homepage's first-screen actions previously lacked the direct equivalent of the English “Ways to help” CTA. Added a visible “Formas de ayudar” button linking to `/es/como-ayudar`.
- Added Supermarket23 as a concrete direct grocery route in both help pages and the Companion's bilingual `ways` answer. Official help pages list delivery to Isla de la Juventud (up to one day after order approval), a published $7.52 delivery fee paid at checkout, and $50/$100/$150 gift cards shareable with family/friends in Cuba for independent purchases. The exact Nueva Gerona address, stock and final fee must still be checked at checkout. No test order has been placed; the store is independent and not a Paintcoder partner or endorsement.
  - Store: https://www.supermarket23.com/
  - Delivery zones: https://help.supermarket23.com/hc/en-us/articles/27257655367195-Delivery-Zones-and-Times
  - Shipping hours and costs: https://help.supermarket23.com/hc/en-us/articles/27257710954139-Shipping-Hours-and-Costs
  - Payment methods/gift cards: https://help.supermarket23.com/hc/en-us/articles/27341942630299-What-Are-the-Accepted-Payment-Methods

### Companion and owner administration
- Production Worker `paintcoder` has `COMPANION_ENABLED=true`; secret bindings exist for Groq, Gemini and OpenRouter. The code's current Groq model ID `openai/gpt-oss-20b` and Gemini IDs `gemini-3.8-flash` / `gemini-3.5-flash-lite` are listed by current provider documentation. This validates model identifiers and secret-binding presence, not successful live inference; a controlled production-origin Companion response test remains pending.
- Public `GET /admin/api/status` currently returns `setup_required: true`. The owner must complete the initial private admin setup (password and second factor) personally; do not create, request or store credentials in chat. Public visitor pages and the private admin setup are separate concerns.
- Forminit `Paintcoder Contact` remains active/public/V1. Its only inbox item is the already cancelled and privately annotated QA submission; it is not a real visitor inquiry, donor, customer or lead. Owner notification delivery succeeded. No workflow runs are recorded; no auto-reply or automated personal response is claimed.

### Acquisition measurement
- The GA4 connector has an active account named Paintcoder, and Search Console has the Paintcoder URL-prefix property active. Properly scoped requests returned no rows for the last 14 days (GA4) and last 28 days (Search Console). This means there is not yet a usable measurement baseline; do not translate “no rows” into a definitive claim that nobody visited.
- Unscoped analytics pulls included Bvelt and other properties. Never attribute those rows or impressions to Paintcoder. Future reports must scope the GA4 account and Search Console property explicitly.
- Continue to measure qualified conversations, confirmed offers, delivered goods/services and verified financial support separately from impressions, followers and clicks.

### Owner confirmation required before further public copy changes
- Historical statement superseded by the owner's 2026-12-15 correction: he has an HP laptop but can use it only during electricity windows. Android remains primary. Public copy should explain the power constraint without claiming continuous laptop access or unverified hardware specifications.
- Public contact details should also be confirmed by the owner before changing structured data or publishing a different email address.

### Next close-out order
1. Complete owner-only admin setup; do not share credentials in chat.
2. Run one controlled live Companion question from the public homepage and verify provider/fallback behavior without using a Preview URL that may bind to production D1.
3. Confirm laptop status and the public contact address with the owner before changing factual copy.
4. Verify this PR's CI, merge only after QA, then confirm the active 100% Cloudflare deployment. No production deployment is claimed before that verification.
5. Verify the first scheduled nightly publishing run by actual platform IDs/URLs; the schedule is active but no recorded run exists yet.


## 37. Previous computer-availability wording — corrected

- An earlier revision incorrectly suggested that a computer remained available to Rainer. That statement is withdrawn and must not be used as a current fact.
- At that earlier checkpoint, the public English/Spanish homepages and Companion knowledge stated that no computer was available. This was later superseded by the owner's 2026-12-15 correction; update the current public facts in sync.
- A computer remains a practical work-enabling need; do not imply that one is already available or owned.


## 38. Static HTML cache freshness — 2026-12-15

- After the direct-grocery update deployed successfully, production's canonical `/ways-to-help` route continued returning an older cached HTML body, while a cache-busted query URL returned the new Supermarket23 content. The Worker deployment was at 100%, so this was a static HTML cache-freshness issue rather than a missing GitHub merge.
- Added the canonical public HTML routes to `assets.run_worker_first` and changed the final static-asset response path to apply `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` plus `Cloudflare-CDN-Cache-Control: no-store` to HTML responses only. Non-HTML assets keep their existing caching behavior.
- CI must validate Wrangler configuration and the local Worker/asset path. After deployment, verify canonical English/Spanish pages without query parameters. Do not claim the cache issue is fixed until those live checks show the new copy.

- Link QA: corrected the English payment-method URL to the current official article and added official shipping-hours/cost links in both languages. The $7.52 fee is paid on the platform with the order before checkout is completed; the recipient does not pay on delivery.


## 39. Owner correction: borrowed laptop returned — 2026-12-15

- Historical owner clarification at that time: a previously used laptop had been borrowed and returned. This was superseded by the later 2026-12-15 owner correction that an HP laptop is now available during electricity windows.
- Superseded by the later owner correction: accurately state that an HP laptop is available during electricity windows; do not imply unrestricted use or unverified specifications.
- Current copy updated in English and Spanish homepages and bilingual Companion knowledge. This correction is authoritative over older project notes, media drafts, generated content and scheduled posts.
- Scheduled publishing must describe the HP laptop as usable only during electricity windows; do not imply unrestricted access.


## 40. Cuba digital-access and payment-control barriers — 2026-12-15

### Owner-confirmed facts
- Rainer's barriers include limited electricity, slow internet and restricted hours of usable computer access, as well as country-based restrictions on work platforms, payment gateways, online stores, developer/AI tools, account verification flows and card/billing features. Availability varies by provider and product; do not claim every service is blocked.
- Bvelt's domain was purchased by a cousin. The cousin also made an initial Stripe setup possible, but the Stripe account belongs to the cousin/third party. Rainer does not control it, has no dashboard or settings access, and cannot independently see or verify whether customers have paid. Do not present it as Rainer's own Stripe account or as an independently operable checkout.
- Rainer is actively learning and building software; the barriers are about access to the infrastructure needed to find work, use tools and receive payment, not a lack of effort or willingness.

### Verified public examples (check before reuse)
- Upwork's eligibility page explicitly says people located in Cuba and Cuban nationals cannot register or use its platform: https://support.upwork.com/hc/en-us/articles/211067778-Who-s-eligible-to-join-and-use-Upwork
- Stripe's restricted-jurisdiction page lists Cuba among prohibited/high-risk jurisdictions: https://stripe.com/legal/restricted-businesses
- Google's official Google AI Studio/Gemini API regional availability page does not list Cuba: https://ai.google.dev/gemini-api/docs/available-regions
- Google says some of its business services are restricted in Cuba, while some personal services may differ: https://knowledge.workspace.google.com/admin/support/troubleshooting/countries-or-regions-where-google-workspace-is-available
- These are specific examples, not a blanket claim that every Cloudflare, Firebase, Google or AI product is unavailable. Confirm each product and use case separately.

### Public-story rules
- Explain the practical chain: access to a job platform → account eligibility/verification → tools and connectivity → ability to receive payment. Any one can fail independently.
- VPN may help reach a website but does not override provider terms, legal restrictions, residency, KYC, card, billing or withdrawal requirements. Never advise false location, borrowed identity or another person's payment credentials.
- Mention the cousin's support factually and respectfully: domain purchase and initial Stripe setup help; account not controlled by Rainer and no dashboard/payment visibility. Do not expose account numbers, login details or family private data.
- Do not claim Bvelt is unable to accept any payment in all contexts; only say the current Stripe setup is not under Rainer's control and cannot be independently administered or verified by him.
- The story must communicate agency: Rainer keeps learning and building with available resources and seeks lawful, sustainable routes to turn that work into income.

### Updated surfaces
- Bilingual homepage story, Companion knowledge, `llms.txt`, media-kit draft and editorial mission updated in this branch. Online-store checkout/card/delivery restrictions are explicitly included; Cloudflare/Firebase are described as product-specific rather than universally blocked.
- Next: add deterministic Companion tests for VPN/Stripe/Upwork access questions; verify current public pages and AI Companion response in production after merge/deploy.


## 42. Companion production 403 root cause and fix — 2026-12-15

### Live test evidence
- A controlled browser test opened the production Companion UI and submitted two generic, non-personal questions. The UI rendered its static fallback: `The question service is temporarily unavailable.`
- Cloudflare Worker telemetry for both `POST /api/companion` requests recorded HTTP 403. The requests had a same-origin `Referer` and `Sec-Fetch-Site: same-origin`, but no `Origin` header.
- `src/index.js` required a non-empty `Origin` header in `sameOrigin()`, so the request was rejected before rate limiting, knowledge matching or provider selection. D1 `comment_rate_limits` remained empty and no AI provider counters were incremented. The test did not reach Groq/Gemini; it does not establish that the keys are invalid.

### Fix in progress
- `sameOrigin()` now checks an explicit Origin first; if absent, it validates the Referer origin against the request origin; if Referer is also absent, it accepts only `Sec-Fetch-Site: same-origin`. Mismatched origins remain rejected.
- `scripts/companion-smoke.mjs` adds tests for same-origin POST without Origin (must pass) and cross-origin POST without Origin (must reject).
- Production has `COMPANION_ENABLED=true`, Workers AI binding, and secret bindings for Groq, Gemini and OpenRouter. Owner confirms Groq/Gemini values are entered; values were not inspected or printed. OpenRouter value/validity is not confirmed.

### Required closeout
- CI must pass, merge, and Cloudflare deployment must succeed.
- Repeat one simple free-text request expected to use Groq and one complex request expected to use Gemini from the public production origin. Check the returned provider label and D1 daily counters; never inspect or store raw messages/IPs.
- If the API then reaches a provider but returns static fallback, inspect only status/cooldown and safe provider error metadata. Do not expose secrets or run POST tests against Preview URLs bound to production D1.


## 43. Latest production and Companion checkpoint — 2026-12-15

### Confirmed
- PR #45 merged into main as `9c7edb3f4d8e84653a172dc3b300294565fb157d`; Spanish copy no longer implies occasional laptop access.
- Latest main commit inspected: `21bfb08699fe4b317d4a149a48e8d4f6615f6d5f`.
- GitHub QA #253 and IndexNow #37 both completed successfully.
- Cloudflare Workers Build `38b5ae17-516b-4a80-b125-ffc796d1b46b` succeeded; deployment `0b99956a-9acb-4f7e-8581-bb8f8fa6ac6e` assigns Worker version `beb5ae56-5eff-477b-b38c-a5a11b0245a2` 100% traffic.
- Production fetches of English homepage, Spanish homepage and `/llms.txt` confirm the public facts and current laptop need.
- Companion same-origin fix is deployed. The prior 403 occurred before provider selection; it is not evidence of bad keys.

### Still open — do not claim complete
- Controlled post-fix free-text production inference, returned provider label and D1 provider counter verification.
- Physical Android/keyboard interaction test.
- Owner-only admin setup and the operational checks listed in AGENTS.md section 13.

### Safety and cost
- Never POST to Worker Preview URLs: Preview may bind to production D1.
- A production-origin smoke writes rate-limit and provider-counter rows. Keep it to an intentional, labeled minimal test; inspect counters/status only, never messages, IPs or secrets.
- Prefer local isolated-D1 tests where possible. Do not invoke metered browser automation by default under the zero-budget constraint.
- The Companion implementation is not waiting for a rewrite. The remaining task is verification only.


## 44. Companion provider diagnostic checkpoint — 2026-12-15

- PR #46's same-origin fix is deployed. Two post-fix browser-origin `POST /api/companion` requests returned HTTP 200.
- Production Worker settings identify the live D1 binding as `f65c5f13-5bf7-411f-9521-53489b583d71`. Its aggregate `pc_setup` counters show Groq=2 and Gemini=1, with 90-second cooldown entries for both; `comment_rate_limits` shows one hashed client row. No raw IPs or messages were inspected.
- Both providers were attempted, but the visible Companion showed one incomplete-looking response and one fallback. A complete successful AI response is not yet confirmed. The 90-second cooldown is the exception path; it does not prove invalid keys or a specific HTTP status.
- PR #49 adds privacy-safe diagnostics: provider name, HTTP status, elapsed milliseconds, text-present flag and exception class only. It never logs message content, IPs, response bodies or credentials.
- After PR #49 deploys, repeat one simple Groq-path and one complex Gemini-path request from the public production page. Use only safe diagnostics and aggregate counters. Do not change model names or cascade order until the failure class is known.


## 48. Current strategic direction — human motivation, AI-led creative and open-ended opportunity — 2026-12-15

This is the latest owner-approved direction. It supersedes earlier handoff wording that required approval of every routine post, treated the owner's photo as the default visual for all content, or framed persuasion as something to avoid entirely.

- North star: improve Rainer's real life, resources, independence and options. Donations are only one route. Also pursue practical goods, essentials, equipment, energy, connectivity, transport, mentorship, introductions, paid work, clients, collaborations, business opportunities, eligible grants/programmes and a future independent business.
- Keep ambition uncapped. A million-dollar future can remain a long-term aspiration, not a forecast, current target, valuation, promise or guaranteed outcome. Never imply current income, customers, donors or business success without evidence.
- Supporters may act from empathy, moral identity, personal values, purpose, satisfaction, karma/reciprocity, pride, ego, status, recognition, belonging, curiosity or mixed motives. Do not judge imperfect motives if the choice is informed, voluntary and genuinely useful. Make helping feel positive; offer optional truthful recognition, never require it.
- Use persuasive storytelling, positive identity, agency, concrete impact, clear choices and creative testing. No deception, coercion, shame, guilt, false urgency/scarcity, fabricated social proof or exploitation of individual vulnerabilities (loneliness, grief, illness, age, financial insecurity, cognitive impairment).
- Rainer's photo is not required in every post. Use real photos for identity and documentary updates; use AI-generated conceptual art, illustrations, typography-led graphics, licensed stock and faceless B-roll for ordinary campaigns. Never present illustrative scenes as proof of actual events, supporters, donations, purchases or outcomes.
- AI handles most routine ideation, research, copy, bilingual adaptation, visual creation, video, captions, alt text, repurposing, scheduling and publishing on authorized connected channels. Routine posts do not require one-by-one approval. Manual owner involvement is reserved for app installs, authentication, identity/security, physical-world actions and material personal decisions.
- Authorized organic destinations: Instagram @paint_coder, Facebook Page “Things I Think”, Pinterest board “Paintcoder — Practical Help in Cuba”. Threads remains pending connection and verification. No paid ads/AI/subscriptions/spend without approval. No unsolicited personal DMs, mass outreach, applications or organization pitches without specific approval.
- Diversify routes: social, SEO/GEO, creators/editors, communities, international and professional networks, equipment programmes, work, clients, collaborations and business development. Verify eligibility and logistics; no single channel is a dependency.
- Future agents must read AGENTS.md and docs/PAINTCODER_EXPERIENCE_PLAN.md as the primary strategic source. Produce finished assets and carry them through publication when authorized tools permit; verify actual post IDs/URLs and record outcomes. Do not ask the owner to repeat documented facts.


## 49. Personal intelligence, visitor continuity and owner escalation — 2026-12-15

### Owner clarification: visitor should be able to reach the real person

The owner clarified that the main goal is not a bot that messages him; incoming contact notifications may already arrive through Gmail/Telegram. The Companion's primary human-connection duty is visitor-facing:
- Identify itself honestly as Paintcoder's AI assistant, but make clear that a real person, Rainer, is behind the project.
- Offer a clear “Talk to Rainer / Contact the person behind Paintcoder” option through verified public channels.
- If a visitor wants to know or contact Rainer, present the direct route immediately, not after more bot prompts.
- Explain realistic channel/response expectations; no invented details, fake live chat or instant-response promises.
- Never impersonate Rainer or forward private chat content without explicit submission and consent.
- Audit existing Gmail/Telegram contact notifications before proposing any new alert pipeline; avoid duplicate inboxes/alerts.
- Visitor success includes a trustworthy human connection, not merely longer AI chat sessions.


The owner has explicitly requested a much more capable Paintcoder agent: it should understand his documented life and goals deeply, proactively find ways forward, accompany site visitors during and after their visit when they choose, and notify him when a human answer or decision is needed.

### Required operating model
- **Owner knowledge:** combine direct owner updates, canonical Paintcoder/Bvelt project facts when relevant, approved notes and authorized connected sources. Track provenance, confidence, freshness, temporary vs durable facts and corrections. Do not claim perfect knowledge or fill gaps by guessing.
- **Profile/message review:** inspect public profiles, posts, analytics and private inboxes only when the exact account is connected, the provider exposes the needed read scope and the owner has authorized it. A social connector/profile connection does not imply private-message access. Do not scrape or bypass access controls.
- **Opportunity discovery:** research practical support, everyday goods, equipment, power, connectivity, transport, mentorship, introductions, paid work, clients, collaborations, eligible programmes and small-business routes. Apply Cuba eligibility, logistics, cost and no-card constraints. Label evidence and recommend one concrete next action.
- **Visitor accompaniment:** understand intent and page context; answer in the visitor's language; offer a relevant next step. Do not trap visitors or optimize time-on-page at the expense of trust. Post-visit follow-up requires explicit opt-in, stated purpose/frequency, a supported channel and unsubscribe/stop.
- **Human escalation:** offers, meaningful opportunities, personal questions, unresolved facts, sensitive issues and owner-specific decisions should create a concise private handoff. Include only information the visitor intentionally provided for contact. Notify the owner through a verified channel and provide a suggested response.
- **Reply workflow:** the agent can draft replies based on approved facts. It must disclose its AI identity and never impersonate Rainer or claim that he has read/replied. Personal replies, negotiations, commitments and sensitive disclosures remain owner-controlled.

### Existing capability assessment
- Forminit Paintcoder Contact is the first system to inspect for private inquiries and owner notifications; prior handoff records show owner notification delivery succeeded for a QA submission, but there is no verified automated workflow or visitor auto-reply. Do not claim a production escalation loop exists.
- Resend is connected, but an owner notification destination, message template and end-to-end delivery must be verified before relying on it for Companion alerts.
- Gmail or other connected channels may be considered only after exact account/scope authorization and a test. Do not assume a connector can send messages to arbitrary personal channels.
- Until a verified owner notification route exists, show the visitor the existing private contact option and do not promise that Rainer has been notified.

### Implementation authority and sequence
The owner has approved adding this strategic direction to the canonical plan. Implement it through Companion phases C6–C10 in `docs/PAINTCODER_COMPANION_SPEC.md`: C6 owner knowledge/provenance; C7 owner handoff/notification; C8 consent-based visitor continuity; C9 proactive opportunity intelligence; C10 privacy-safe outcome learning. Do not rebuild C0–C5 or claim C6–C10 are implemented merely because they are documented.

Maintain separate owner and visitor data, source/consent/retention records, no hidden fingerprinting, no sensitive-trait profiling, no unnecessary raw-message retention, no raw PII in logs, bilingual parity, static fallback, provider budgets and zero-cost defaults. No unsolicited follow-up, third-party outreach, applications, purchases, spending or consequential commitments without the relevant explicit authorization.

## 50. Owner availability and delayed replies — 2026-12-15

Rainer's response availability is affected by intermittent electricity, unreliable internet and limited mobile data in Cuba. The Companion should explain this only when relevant (contact requests, response-time questions or delayed replies), direct visitors to a verified contact route, and say he will respond as soon as conditions allow. Do not promise instant/live replies, claim read/delivery/notification without evidence, dramatize or repeat the caveat unnecessarily. Never let it become a barrier between visitors and Rainer.


## 51. Flexible publishing and short-form video priority — 2026-12-15

The owner clarified that ordinary publishing must not be restricted to a fixed hour or weekly posting window. Publish whenever a useful, timely, original and verified piece is ready; the weekly automation is only a periodic review/safety net, never the sole publishing opportunity or a quota. Do not publish merely to fill a calendar.

- Prioritize original vertical short-form video: Instagram Reels and Facebook Reels first, with YouTube Shorts when the finished asset and connected channel support it. Use concise story-led hooks, clear narration/captions and a real next step. Reuse/adapt a strong master video across channels only when format, copy and audience fit.
- Supporting posts, carousels and Pinterest Pins remain useful, but should complement rather than displace video production. Do not pass off a still image as a Reel.
- The owner has standing authorization for routine, truthful organic posts on the connected Instagram @paint_coder, Facebook Page “Things I Think”, Pinterest board “Paintcoder — Practical Help in Cuba”, and connected YouTube channel. Threads is not connected and remains unavailable until verified.
- HeyGen Free currently reports 3 of 3 monthly video allowances remaining (checked 2026-12-15); do not buy credits or upgrade. The previously prepared faceless story script still requires explicit owner approval before generation. After generation, inspect the render, confirm public video URL/format, then publish and record each platform's returned ID/URL.
- Latest confirmed ad-hoc publication: Facebook Page “Things I Think”, post ID `847820485088678_122156853231160573`, about realistic response delays caused by electricity, internet and mobile-data limitations. This is a confirmed publication, not evidence of reach or engagement.
- The flexible distribution automation `6b20be78898c81919a4cbfa701bfc4cf` was updated successfully: its weekly check is explicitly a safety net; priority is reviewed short-form video, then suitable supporting organic posts. Its next scheduled check remains Wednesday, 2026-12-16 at 19:00 America/Havana.
- Never invent reach, views, saves, clicks, supporters or outcomes. Record platform-confirmed IDs and URLs; report analytics only after reading them from the connected source.


## 52. Shipped Companion clarification and verified contact-form notification path — 2026-12-15

- PR #51 merged to main: `33883c7f85a3956fab50e3c110e48f6bd79affef`.
- English/Spanish deterministic and AI responses now explain electricity outages, intermittent internet and limited mobile data; reply-delay questions route to the contact answer. Visitors are invited to write and told Rainer will respond as soon as conditions allow.
- Paintcoder QA passed. Cloudflare Workers Build `97d80ce9-bf68-469a-b1be-0a3d29fed321` succeeded; Worker version 191 is deployed at 100% traffic.
- Forminit Paintcoder Contact (`ujh1gi1e8xa`) is active/public. One self-test submission from the owner's own address is marked cancelled; Forminit logs show its notification email was sent and Gmail contains the matching notification. This verifies the owner's notification path for a self-test only, not an independent visitor submission or a complete reply loop. Forminit health check found no issues in the last 7 days.
- The site has public contact-email and Telegram settings configured; WhatsApp is empty. The Companion's contact action routes to the public contact section, where those channels and the private form are available. Do not reveal the underlying values in private notes or logs unnecessarily.
- C6–C10 remain open: no owner-only structured memory/provenance ledger, no dedicated handoff queue/deduplication/owner reply workflow, no visitor follow-up opt-in, no opportunity digest and no privacy-safe outcome analytics. Do not duplicate the working Forminit email notification.


## 53. Verified direct contact channels added to Companion — 2026-12-15

- PR #52 merged: `4af2c4b9cd5b33944f5ad51701c92fdbe1514fff`.
- English/Spanish deterministic answers, offline browser fallback and AI system guidance now tell visitors that the public contact section lists Telegram, email and the private Forminit form.
- The existing contact action still navigates to the contact section; it does not expose private contact values inside the chat.
- QA passed. Cloudflare Workers Build `361bae19-bedf-451f-8054-d63913a30219` succeeded. Worker version 194 is deployed to 100% traffic and retains the production D1 binding.


## 54. Owner correction: HP laptop access and media state — 2026-12-15

- Current device reality: Rainer has an HP laptop but can use it only during electricity windows. The Android phone remains the primary device for most work. This supersedes the earlier December 15 note that the borrowed laptop had been returned and no computer was available; that earlier note was accurate at the time but is no longer current.
- Public copy must not say he has no computer. Explain that power cuts limit laptop use and that reliable power/connectivity are the practical work-enabling needs. Do not claim the HP laptop is new, powerful or fully adequate; confirm its specifications before recommending upgrades or replacement.
- HeyGen Video 2 (`b092fb9f986a4b0899ab619ef4fc791a`) is completed: 15 seconds, 9:16, 768p, no narration or on-screen text. It is not published. Remaining Free allowance is unknown; do not buy credits or upgrade. Do not publish directly from the HeyGen animated-short workflow.


## 55. Verified distribution and production closeout — 2026-12-15

- New original Pinterest artwork `assets/pinterest/04-flexible-hours.svg` was published successfully to the Paintcoder board. Pin ID `677721443979269929`; URL: https://www.pinterest.com/pin/677721443979269929/. It uses dry, universal humour about flexible office hours and real power constraints; it does not depict a real event.
- The flexible distribution automation was updated successfully. It now describes the HP laptop as usable only during electricity windows and records the new Pin in its no-repeat list. It remains enabled with flexible weekly safety-net timing; next check: 2026-12-16 19:00 America/Havana. No run history exists yet, so do not claim it has autonomously published anything.
- GitHub QA run #331 passed for the current-device correction PR. Main commit `b8f653305cf50dec13f1b2f9b9fffbf166e2fdbf` deployed successfully through Cloudflare Workers Build `4debb983-dc3c-433d-ba50-c7e4e0ad28b8`; deployment `4f0792e3-b93d-4c69-b7bf-f5cc54dbfed3` assigns Worker version `8081d9fd-e571-45f7-8901-c87f9c6a8251` 100% traffic (2026-12-15 17:47:52 UTC).
- The production content update now reflects the HP laptop / electricity-window reality in English and Spanish homepages, Ways to Help, Companion knowledge, `llms.txt` and README. No browser-level live-page fetch was available during this verification; deployment/build status is confirmed.
- HeyGen Video 2 is complete but remains unpublished. Do not publish it directly from the HeyGen animated-short workflow. No paid credits, subscriptions or upgrades.


## 55. New cross-platform editorial post — 2026-12-15

- Added `assets/pinterest/05-next-workable-step.svg` (commit `88df29e8b568f04f2fd9822c35cdea9e24aa8033`). It uses a dark teal editorial workspace illustration and the line: “Perfect conditions? Still waiting for those. So I work with the next workable step.” This is illustrative artwork, not documentary evidence.
- Published Pinterest Pin `677721443979270152`: https://www.pinterest.com/pin/677721443979270152/ on board `677721512615894651`.
- Published Instagram image post, media ID `18133339036850815`, account `17841440840677897` (`@paint_coder`).
- Published Facebook photo post `847820485088678_122156859045160573`, Page `847820485088678` (“Things I Think”).
- Copy emphasizes builder mindset and real constraints without making the power cuts the entire identity. No paid promotion or fabricated outcomes.


## 56. First-visitor readiness audit — 2026-12-15

- A fresh production review covered both homepages, both help guides, both transparency pages, both journey archives, robots.txt and sitemap.xml. All primary routes returned readable content; the sitemap and robots file were accessible. Internal fragment links and duplicate element IDs were checked across the eight principal HTML pages; no broken local anchors or duplicate IDs were found.
- The review found one bilingual parity defect: the Spanish homepage's reality card described only an Android phone and omitted the existing HP laptop, although the English homepage and canonical owner facts correctly state that the laptop is usable during electricity windows. The Spanish card is corrected to match the approved facts without claiming that the laptop is always available.
- The English and Spanish help guides each repeated their Open Graph type, title and description metadata. The duplicate trio is removed so each page emits one authoritative value for each field.
- Automated regression tests now protect the device facts in both languages and enforce unique Open Graph core tags on both help guides. The existing QA workflow runs these with the full test suite, Worker syntax checks, Wrangler validation, isolated D1 Companion smoke tests and a no-deploy build.
- The latest pre-fix main QA run (#337) passed. No pull requests were open before this bounded fix. The Worker architecture/deployment check at 18:38 UTC confirmed the current production version at 100% traffic with the production D1 binding. Re-check after this PR is merged; do not call this patch live before that confirmation.
- The audit does not close Companion C6–C10. Owner provenance/memory, a private handoff queue, visitor opt-in continuity, opportunity digest and privacy-safe outcome learning remain explicitly open. Do not imply these are available to first visitors.


## 57. First-visitor release verified in production — 2026-12-15

- PR #58 merged to main as commit `92321ea229caac334add7b893b633ac57835d7db`.
- GitHub Actions Paintcoder QA run #339 completed successfully: https://github.com/rayleblanc/paintcoder/actions/runs/49617758038.
- Cloudflare Workers Build `b6a8798d-82aa-48fb-bc6b-074f23cd0d2b` completed successfully. Worker version `7e644427-c4a4-43ea-81ea-f179e6dd7840` is deployed at 100% traffic under deployment `0375af53-f748-4992-ae35-37403b009d16` (created 2026-12-15 18:42:28 UTC). The Cloudflare Worker architecture read confirms the production D1 binding `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`), not the preview database.
- Post-deploy live fetch confirmed the Spanish homepage includes the HP laptop / Android reality card and both public help guides load. Source and QA checks confirm each help guide has exactly one Open Graph type, title and description.
- Eight principal HTML pages passed static checks for duplicate IDs, broken same-page anchors and missing local image assets. All eight have one title, description, canonical URL and one each of the three core Open Graph tags. Sitemap and robots.txt are reachable.
- Forminit `Paintcoder Contact` (`ujh1gi1e8xa`) is active and public. The connected Forminit health check reports zero forms with delivery or workflow issues in the last seven days. This is not a new independent visitor submission test; the earlier owner self-test remains the only documented end-to-end submission test.
- Official Supermarket23 help pages were rechecked: delivery to Isla de la Juventud is listed at up to one day after approval, the published delivery fee is $7.52, and gift cards are listed at $50, $100 and $150. The live Cubamax homepage still advertises its December 2026 Isle promotion from $3.99/lb for up to 44 lb; exact item terms and next departure remain unverified and must be confirmed directly.
- HeyGen Video 2 (`b092fb9f986a4b0899ab619ef4fc791a`) remains completed but unpublished. The HeyGen animated-short workflow explicitly forbids publishing that asset; do not bypass the restriction through another publisher. Video 1 remains the last confirmed HeyGen-related video publication across Instagram, Facebook and YouTube.
- The seasonal holiday section remains temporary through December 31, 2026 and is configured for automatic removal at the start of January 1, 2027 Cuba local time. Do not extend it without fresh approval.
- This closes the bilingual/SEO first-visitor code correction only. Companion C6–C10, GA4 web analytics (no Measurement ID is configured), independent visitor submission test and mobile-device visual acceptance remain open. Do not claim owner handoff queue, visitor follow-up opt-in, opportunity digest or outcome analytics are live.
