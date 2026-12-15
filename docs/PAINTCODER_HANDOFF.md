# Paintcoder — canonical handoff for future chats and agents

## Mission
Paintcoder exists to help its owner improve real living and working conditions through genuine financial support, compatible goods/equipment, practical expertise, introductions and opportunities. It must make it easy for visitors to understand the story, assess needs and evidence, ask questions, and choose a meaningful way to help.

The primary outcome is real support and practical improvement, not page views, chat engagement, wallet clicks or a polished story alone.

## Product principles
- The site is a human, credible experience—not a wallet landing page, store, affiliate site, public social network or conversion bot.
- Keep direct financial support visible. Also accept relevant equipment, sourcing help, supplier introductions, expertise, opportunities, questions and criticism.
- A visit, share, wallet copy, chat or form submission is not a donation. Only confirmed receipts and outcomes count as support.
- No guilt, fake urgency/scarcity, emotional profiling, simulated intimacy, donor rankings, gamification or manipulative persuasion.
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
5. Preserve owner approval for personal disclosures, purchases, public content, outreach, replies and material production actions.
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
- About three hours of electricity per day, mostly mobile, limited laptop access and very slow internet. Keep workflows light, resumable and mobile-friendly.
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
