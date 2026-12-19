# Paintcoder — canonical experience and website improvement plan

> Read AGENTS.md first. This plan is the execution source for the public website's story, audience, emotional experience, content hierarchy and remaining improvements. It supersedes older website-redesign checklists and completed audit tasks that are no longer actionable. It does not authorize changes to the mission, personal facts, approved media or public financial claims.

## Execution status — current implementation pass

This is an implementation pass, not a new audit cycle. Use the existing findings and close work in bounded batches. Do not repeat a general site audit unless a concrete defect appears.

- [x] **W0 — bounded inventory:** confirmed the current English/Spanish home and help routes, existing photo gallery paths, approved Leonardo website illustrations and update/transparency pages. Protected media remains in place. No further inventory pass is required for this release.
- [x] **W1 — bilingual story update (including Cuba access and Shopify experience):** English and Spanish homepages now describe Bvelt as a personal project with no paying customers, remove the sales invitation, remove the unsupported US$2,000 active target, remove headphones from the mobile need, combine the power station and solar panels as one integrated system, relabel the mobility option as motorina, move the temporary holiday note below the core needs, replace unrelated US/Canada home-price comparisons with the owner-reported local estimate and a clear verification caveat, add the CUP/international-access and Shopify story, surface a short access preview, and remove small-business framing from hero metadata.
- [x] **W2 — photo preservation:** all existing real-photo paths and approved Leonardo website illustrations remain unchanged. Existing home/gallery photo sequence is retained; do not replace assets.
- [x] **W3 — route compatibility:** added an English updates compatibility page that forwards visitors to /wall.
- [x] **W4 — help-page first pass:** English and Spanish help introductions explain the three need horizons; the detailed energy section now treats the power station and compatible solar panels as one system while allowing bundled or separate purchases after compatibility checks.
- [x] **W5 — transparency and updates:** the English and Spanish transparency pages now show honest, language-specific empty states immediately, before the ledger script loads; the script still replaces them with verified data or a clear load error. The English and Spanish update pages exist, and the missing English /updates path forwards to /wall. No fabricated records or content were added.
- [x] **W6 — automated acceptance:** PR #88 merged to main as `9d6578e4847164b01c1ec538f0e04fe8ae5a1d0c`. The follow-up content changes clarify the exploratory US$5,000 stall idea without making it a fundraising target, and give both ledger pages truthful empty states. QA passed on the latest main commit: Worker/browser syntax, deterministic tests, Wrangler config, full local D1 migration history, local Worker startup, Companion HTTP smoke test and build/dry-run. No photo or approved Leonardo asset files were changed.
- [x] **W6 — production acceptance (latest release):** Cloudflare confirms deployment `865a4689-7b06-4709-8931-566c3717cd79`, Worker version `21082e76-5823-4ee4-8d50-6e71a3389c86` (#282) at 100% traffic, created 2026-12-16 02:26:57 UTC, 46 seconds after main commit `8d4af2381f66ad477e28a5af957907bf0613ed28`. Live checks confirm the latest `design-2026.css` mobile contrast/overflow/portrait rules, the long-term-goal JS and JSON, English/Spanish help pages, homepage/story, wall/updates and transparency routes. GitHub Actions' deploy step was skipped, but this separate Wrangler/Cloudflare deployment is independently confirmed. The goal JSON remains `verifiedTotal: null`; no unverified balance is displayed.
- [x] **W6 — bounded responsive/mobile acceptance:** inspected the deployed EN/ES homepages and help page, real-photo loading, needs, contact form and footer. The browser automation could not force an exact 390px viewport, so no pixel-perfect claim is made. Source and existing QA confirm the mobile nav wraps at narrow widths, long labels use overflow-wrap:anywhere, and wallet addresses use overflow-wrap:anywhere/word-break:break-all; the mobile-navigation regression test already locks the responsive wrapping. No confirmed clipping, broken images, overlap or contrast defect was found. Do not add a hamburger solely to satisfy an unsupported assumption; keep the existing wrap behavior unless an actual device shows a defect.
- [x] **W7 — requested high-income Google developer perspective review:** completed as a heuristic review of the bilingual candidate copy and site journey. The story is understandable and credible when the visitor reaches it; the main discovery weakness was that the Cuba access barrier was buried in a collapsed sixth chapter. A concise preview and anchor link were added under the story introduction in both languages. The reviewer lens also confirmed that the lack of a fixed total and private confirmation before purchases are honest trade-offs while prices and logistics remain unverified. No further redesign is recommended.
- [x] **W8 — initial organic distribution batch:** owner-authorized publishing on 2026-12-17 produced 13 confirmed placements across Facebook, Instagram, Pinterest and YouTube. This confirms publication only; no reach, visits, messages or support outcomes are inferred. The second YouTube upload was blocked by the daily quota; TikTok rejected the ZSky media host; LinkedIn and Threads are not connected.
- [ ] **W8b — account identity and controlled follow-up:** account identity gaps remain (Facebook Page “Things I Think”; Instagram bio omits house painting; Pinterest profile points to tutieasy.com and retains unrelated legacy product pins). No profile name, bio, history or published post is changed without approval of the exact copy, destination and settings. This is a distribution-governance item, not a blocker for the website.
- [x] **W9 — Google Search Console baseline (2026-12-17):** the Search Console property is connected. The English homepage is indexed and passes URL inspection; the Spanish homepage and both help pages are currently unknown to Google and have not been crawled. The submitted sitemap was downloaded, remains pending, and reports zero errors and zero warnings. Search Analytics returned one impression and zero clicks over the last 28 days. This is a baseline, not total site traffic. The connected Search Console actions support inspection and sitemap listing, not a direct request-indexing action; monitor for Google recrawl rather than claiming indexing is complete.

W0–W7 are complete for this content and heuristic-review pass. The initial W8 publishing batch is complete; W8b account identity and controlled follow-up remain opt-in and require exact owner approval. W9 is the Search Console baseline; recrawl and indexing remain external Google processes. These items are not blockers for the current website experience. Do not restart W0–W7 unless a regression is demonstrated. Do not restart W0–W6 unless a regression is demonstrated.

## 1. Mission — the decision filter

Paintcoder is Rainer's personal page. It tells his real story and gives people who can afford it and genuinely want to help a clear, voluntary way to do so. The aim is a better, more stable and dignified life—not selling Bvelt, pitching a startup, raising investment, presenting a guaranteed success story or asking visitors to rescue someone through pity.

Rainer works, paints houses, teaches himself software development and tries different ways to improve his circumstances. He has built and launched Bvelt, but it has no paying customers; its future is uncertain. He does not know which path will work. That uncertainty is part of the truth and must not be hidden behind promises.

The page should leave a visitor free to help, ask a question, share the story or leave. No guilt, pressure, false urgency or implied obligation.

**Decision test:** does a proposed change help a visitor understand the real person, his situation, the possible ways forward and the voluntary choices available—without exaggeration or manipulation? If not, do not add it.

## 2. Audience and primary markets

Paintcoder's international discovery is open across the **United States, Canada, the United Kingdom, Australia and Europe as a whole**, while also welcoming discovery from **Asian countries and other regions**. The four English-speaking countries remain initial distribution anchors, not an exclusive boundary. Europe is an explicit broad target; Asia is open for exploration rather than treated as one homogeneous audience. English remains the primary international discovery language for now, with Spanish as a complete, natural equivalent. Add localized language or channel experiments only where evidence, translation quality and practical reach justify them.

This is a market/channel scope, not a demographic claim. Do not assume that people in these countries are wealthy, comfortable, generous or able to help. The intended emotional connection is with people who may have had more reliable access to electricity, internet, education, equipment, international payment services and consumer choices than Rainer currently has. The story should let visitors recognize that contrast through concrete facts, without accusing them of having trivial problems or making them feel guilty.

The Cuban diaspora and Latino communities are not the centre of the acquisition strategy. Some people in those communities may already have relatives or friends in Cuba and their own commitments; shared identity does not create an obligation or guarantee willingness to help. They remain welcome and may surprise us, but the strategy must not depend on them.

People who are beginning to learn software or build projects may be inspired by Rainer's example. Treat that as an inspiration and encouragement outcome, not as a reliable source of donations or material help. Do not invalidate their own frustrations or tell them that their problems do not matter.

Keep the door open to unexpected visitors, creators, professionals, organizations and companies. Do not create a fixed donor persona or infer generosity from nationality, income, age or occupation. Let real conversations and outcomes—not stereotypes—change channel priorities.

## 2A. Cuba's economic access gap and the Shopify experience

The public story must explain that the barrier is not only having too little money. It is also the ability to convert CUP savings into usable international purchasing power, access a supported card/payment method, satisfy platform eligibility rules, and receive or ship goods to the island. Keep the distinction between personal experience and national statistics explicit.

- The owner's family example: his mother's monthly salary was estimated by him at approximately US$6 using the exchange rate he referenced. This is one household example, not a national salary average. US$25 would represent more than four months of that full monthly salary before food, hygiene, clothing or any other expense. Do not frame saving as easy or purely mathematical.
- The pandemic-era Shopify experience is part of the owner's actual story: personal savings, a friend's Walmart debit card in the United States, the equivalent amount handed in cash in Cuba to the friend's father, a Shopify store built with a VPN and plugins, phone top-ups to maintain internet access, then a failed signal/VPN connection, an account block as experienced by the owner, and lost subscription/domain costs. Do not invent further details or assert a confirmed technical reason for the block.
- Describe this as a fragile dependency, never as a recommended workaround. A VPN does not confer country eligibility or a compliant payment method. Do not encourage borrowed identities, false location, KYC evasion or platform circumvention.
- The conclusion is unequal starting conditions, not lack of effort. The owner seeks a chance to build a more independent life himself, plus some stability and alternatives if a project fails—not a guarantee, a software buildout by a benefactor, or an investment in Bvelt.

The chapter belongs in the existing sixth story chapter in both languages. Preserve its approved Leonardo illustration and all other imagery. Keep the story concise enough to scan, with the economic example and Shopify episode as the concrete evidence; do not create a new campaign target or imply that a specific amount solves the access problem.

## 3. Emotional and motivational framework

Use positive, ethical human motivations: empathy, kindness, values, purpose, the satisfaction of being useful, pride in making a tangible difference, reciprocity, belonging, curiosity and the wish to support someone's effort. A visitor may have several motives. Do not judge them or exploit them.

The emotional sequence is: human recognition; respect for effort and agency; meaningful understanding of how practical help could matter; freedom to choose; trust through clear evidence; and continuity through genuine updates. No manufactured cliff-hangers or daily posting quota.

Never use pity theatre, shame, fear, emotional blackmail, false scarcity, fabricated testimonials, invented supporter counts, false matching, guaranteed outcomes, deceptive images or promises of karma/returns. Do not target a person's vulnerabilities or presumed psychological state.

## 4. Real needs — retain and organize them

The needs are real and must not be deleted merely because there are several. The issue is presentation: they must not look like an unprioritized shopping list or simultaneous demands. Group them by the role they play in improving life, and state readiness/status honestly.

### A. Living better now — immediate stability

Include food and basic daily necessities; clothing and footwear; electricity costs and reliable access to power; mobile phone/device needs and connectivity/mobile data; and other owner-confirmed essentials that are current at publication.

**Remove headphones/earbuds from the mobile need.** Do not imply the request is for a phone plus accessories unless the owner confirms a specific device and cost.

Show this category first. Do not invent a monthly total or imply every item is urgently needed at once. Reconfirm current priorities before making a focused ask.

### B. Enabling work and practical independence

Include:
- A suitable laptop or desktop computer and genuinely required compatible components/peripherals, after checking the actual configuration. Rainer currently works mainly from Android and owns no laptop or desktop.
- **One integrated solar-power system: power station/energy storage together with solar panels.** Present them as one coordinated solution because they work together, even though each component may be purchased separately. Explain a compatible staged purchase only as a sequence, not as two unrelated needs. Verify compatibility, capacity, solar input, safety, warranty, shipping and total cost before naming a model or target.
- Internet/connectivity improvements where practical and available.
- A motorina/electric motorcycle as a possible way to improve local mobility and enable deliveries or other work. Treat it as an option under evaluation, not guaranteed income. Check legal status, local availability, charging, battery replacement, maintenance, safety and total cost before publishing a price.

Keep approved Leonardo illustrations of the workstation/laptop and power system on the website. They are conceptual representations of possible needs, not proof of current ownership.

### C. Building longer-term independence

Include:
- Exploring the approximately **US$5,000** idea: investigate wholesale purchases in Havana and a small stall/shop in Nueva Gerona. This is exploratory, not an operating business, verified supplier agreement, inventory purchase or profit forecast. Research permits, sourcing, transport, payment, customs/tax rules, inventory and margins before asking for funds specifically for it.
- A modest independent home in the longer term and the possibility of building a family. This is a life goal, not a request for a visitor to buy a house and not a near-term guaranteed outcome.

Keep these possibilities visible but clearly label them exploratory/long-term. Do not combine them into one opaque funding target.

### Priority and evidence rules

- The categories organize the story; they do not automatically establish a ranked funding campaign.
- For an item-specific request, record exact scope, owner-confirmed priority, cost evidence, delivery/logistics, what is already owned, what is missing, and what happens if only part is funded.
- Do not publish unsupported prices, totals, supplier claims, delivery promises or currency conversions.
- The earlier **US$2,000** headline was not supported by a verified itemized budget in the last review. Do not reuse it as a current target unless a transparent, owner-approved breakdown is assembled. Do not conflate it with the separate US$5,000 exploratory stall idea.
- Offers, pledges, clicks and messages are not received funds or completed outcomes.

## 5. Photo and visual direction — preserve the real evidence

**The owner's real photographs are essential and must be kept.** Do not remove them, replace them with AI imagery, crop them destructively or treat them as disposable decoration. Organize them deliberately so the page tells a coherent human story.

Recommended sequence and roles:
1. **Opening / identity:** choose the strongest authentic, approachable portrait or real-life photo that helps a first-time visitor connect with Rainer. Do not use a stock-person substitute.
2. **Everyday reality:** group real photos that show the place, daily environment and actual circumstances, without manufacturing hardship.
3. **Work and effort:** organize real photos of painting, building, learning and software work as evidence of initiative and persistence.
4. **Projects and progress:** show authentic project/work-in-progress photos, with concise captions explaining what is actually happening.
5. **Life and goals:** use approved conceptual illustrations only where a real photograph cannot exist yet; label them clearly as illustrative/future possibilities.

Do not force every photo onto the home page. Use a small, purposeful selection near the story and retain a fuller gallery/wall. Captions should identify what the image actually shows, approximate date/context where known, and whether it is documentary or illustrative. Never invent dates or context.

### Approved conceptual imagery

Preserve the existing approved Leonardo website illustrations, including workstation/laptop, power station and solar panels. The power station and solar panels must be presented as one integrated energy solution, not two competing or unrelated campaign asks. Their images may remain separate if that is how the assets are designed, but text, category, card and budget presentation must explain the coordinated system.

The earlier objection to tablet/graphic-designer imagery applied to social posts and Pinterest Pins, **not** to approved website illustrations. Do not remove the website art. Do not portray Rainer as a tablet owner, graphic designer or current laptop owner. Generated imagery must never masquerade as documentary proof.

## 6. Website content architecture and visitor journey

Reuse and reorganize the existing site rather than rebuilding it wholesale. Keep the existing Story / Journey / Make It Happen structure where useful, but make the purpose immediately clear.

Recommended order:
1. **Who I am and why I am sharing this.** First-person, concise, human, grounded in Nueva Gerona, Cuba. The first screen establishes the person and purpose before a temporary update or list of objects.
2. **My life and reality.** Real photos, work, learning, constraints and ordinary life. Explain difficulties plainly without calling the situation extreme poverty or staging deprivation.
3. **What I have been trying to build.** A brief factual mention of Bvelt: launched, no paying customers so far, uncertain future. Keep an optional link, but remove sales language, product pricing, trial offers, customer-acquisition CTAs and investor framing from Paintcoder.
4. **Ways life could improve.** Present the three need groups in order: living better now; enabling work and practical independence; longer-term independence. State which items are current, under evaluation or exploratory.
5. **How someone may help.** Clear voluntary options: practical purchase, appropriate goods, contribution through verified routes, useful contacts/advice/opportunities, sharing or asking a question. No pressure.
6. **Real updates and progress.** Genuine updates that distinguish offers from received support and actual outcomes.
7. **Transparency.** Explain what is received and how it is recorded, while protecting supporter privacy.
8. **Contact / conversation.** Make human contact easy to find and explain response delays only when relevant.

### First-screen treatment

Lead with identity, story and purpose—not a seasonal message, equipment catalogue or Bvelt. A seasonal/holiday note may appear as a small dated update when relevant, not as the permanent main headline. Keep the first-screen copy concise enough for a mobile visitor to understand within seconds. A true detail can still be framed with restraint so the visitor understands and respects Rainer rather than being pushed toward pity.

## 7. Ways to help — simple first, detail second

The main help page should explain choices in plain language before logistics:
- Help with a current practical need.
- Purchase or send a specific item after confirming compatibility, availability and delivery.
- Offer advice, a useful introduction, a work opportunity or practical assistance.
- Share the story with someone who may genuinely care.
- Make a voluntary contribution through a verified route, if available and lawful.

Keep detailed carrier names, shipping restrictions, battery rules, rates, store links and technical instructions in a secondary guide or expandable section. Do not delete useful research; move it out of the primary decision path. Never imply shipping or payment is available until checked for the specific route and current rules.

## 8. Bvelt — truthful mention, not a sales funnel

Bvelt is part of Rainer's story because he has spent time building it under difficult conditions. Keep a short, honest explanation and optional link as evidence of effort. State that it has no paying customers so far and that the future is uncertain. Do not put product pricing, free-trial promotion, sales CTAs, “contact me to discuss your business” customer-acquisition language, investor framing or unsupported claims about revenue/traction/impact on Paintcoder. Do not imply support is an investment in Bvelt.

## 9. Updates and transparency

- Maintain a chronological log when there is a real development: work completed, a challenge, a decision, an opportunity, support received or a verified result.
- No required daily/weekly schedule. Publish when there is something meaningful and true.
- If the public ledger has no verified entries, show an explicit empty state such as: “I don't have any verified contributions to record yet. If that changes, I'll document it here.” Add a short privacy explanation.
- Never leave a permanent “Loading verified entries…” state when the ledger is empty or unavailable. Distinguish empty, loading and error states.
- Separate money received, goods received, services delivered, opportunities pending and outcomes verified. Protect contributor identity unless they explicitly consent to recognition.
- Paintcoder is an individual personal-support project, not a registered charity or NGO. Do not imply tax deductibility.

## 10. Audience discovery and distribution

### Primary market focus
- Prioritize organic discovery in the United States, Canada, the United Kingdom, Australia and Europe broadly; keep Asian countries and all other regions open for discovery and selective testing.
- Use natural English as the primary international copy for now. Keep Spanish fully available and accurate; test additional language adaptations only when there is a credible audience/channel reason and high-quality translation.
- Adapt examples and distribution context to local language and platform norms without suggesting that visitors' lives are easy, their problems are unimportant or that they owe help.
- Do not treat Europe or Asia as single cultures or assume uniform income, values, payment access or willingness to help. Prioritize by actual reach, qualified conversations, payment feasibility and practical support options.
- Do not make Cuban diaspora or Latino audiences the centre of acquisition. They remain welcome secondary audiences; never presume that shared identity means capacity or obligation.
- Technology beginners can be encouraged by the story, but are not the assumed source of financial/material help.
- Keep all other audiences open; do not hard-code wealth, nationality or occupation as a donor proxy.

### Experiments and channel learning
- Test a small number of organic posts or placements in relevant, rules-compliant spaces across the initial English-speaking markets and selected European/Asian contexts as evidence permits. No paid reach, spam, mass DMs or unsolicited mass outreach.
- Use the actual story: house painting in Cuba + software development from Android + real access constraints + a direct invitation to practical help.
- Separate inspiration content from direct support requests. A post can motivate someone without asking that person to donate.
- Track attention, site discovery, help-page interest, contact/payment intent, real conversations and realized support separately.
- Do not publish another large generic batch merely to create activity. Use evidence from existing posts and small controlled tests to decide what to publish next.

### Future company and product collaborations
If genuine reach and trust develop, companies in technology, electricity/solar/power, food, clothing/footwear, connectivity, logistics and useful equipment may be relevant. Potential collaborations could include a product contribution, a loaned device, a sample, a service, delivery support or an honest review. This is exploratory and must not be presented as an existing partnership or a near-term forecast.

Editorial and trust rules:
- Never claim a partnership, sponsorship, product receipt or endorsement until confirmed.
- Disclose clearly when an item was gifted, loaned, discounted or sponsored, including any material connection relevant to the review.
- Reviews must reflect actual use and independent judgment. Never guarantee positive coverage, a star rating, sales, reach or a predetermined opinion.
- Do not claim to be a large creator or promise audience metrics that do not exist.
- Do not solicit companies with inflated analytics. A future media/partner kit must use current, dated, verified metrics and honest reach limitations.
- Do not accept unsafe, incompatible, legally restricted or impractical products just because they are offered. Confirm shipping, customs, batteries, warranty, service and last-mile delivery to Nueva Gerona before acceptance.
- A brand collaboration is secondary to Paintcoder's personal story and practical needs; it must not turn the site into a review channel or commercial agency.

## 11. Accessibility, performance and language

- Mobile-first, especially Android.
- Fast and resilient on slow, intermittent internet; avoid heavy assets and unnecessary scripts.
- Readable contrast, clear focus states, keyboard navigation and accessible labels.
- English and Spanish must be meaningfully equivalent, including needs, transparency, status labels and contact routes.
- Do not rely on color alone to convey status.
- Preserve the existing zero-cost/no-card technical approach.
- No paid services, APIs, advertising, card-required storage or subscriptions without explicit approval.

## 12. Bounded implementation plan

Complete in order where dependencies allow. Close each task only after checking the relevant production behavior in both languages and on mobile where applicable.

### W0 — Repository and asset inventory — CLOSED
A bounded inventory of the current EN/ES home/help routes, photo paths, approved Leonardo website illustrations, update pages and transparency page has been completed for this release. No further general inventory is required. Do not move, delete, regenerate or overwrite images.
**Acceptance:** protected media and routes are accounted for; implementation can proceed without reopening discovery.

### W1 — Canonical copy and information hierarchy — CLOSED (including Cuba access and Shopify story in EN/ES)
- Draft revised English and Spanish story using this plan.
- Replace seasonal-first hierarchy with identity and purpose; retain a dated seasonal note as a secondary update if relevant.
- Reorganize all real needs into the three groups without deleting any genuine need.
- Remove headphones/earbuds from the mobile need.
- Combine power station and solar panels into one integrated solar-energy system in headings, cards, text and budget presentation.
- Recast Bvelt as a brief factual part of the story and remove sales intent.
- Resolve the unsupported US$2,000 target: create an owner-approved evidenced breakdown or stop displaying it as an active target. Never merge it with US$5,000.
**Acceptance:** owner-approved facts only; EN/ES parity; no contradictory CTA or promise.

### W2 — Real-photo story sequence and visual preservation — PRESERVED / FIRST PASS COMPLETE
- Organize existing real photos into identity, everyday life, work/effort and progress.
- Choose a small set for the home page and preserve the useful full gallery.
- Retain all approved Leonardo website illustrations for workstation/laptop and integrated solar-energy system.
- Add illustrative labels where future equipment could be mistaken for current possessions.
- Preserve original files and avoid destructive edits; use existing paths where possible.
**Acceptance:** all real photos accounted for and correctly captioned; no approved image lost; no fictional ownership implied.

### W3 — Homepage and navigation — CLOSED
- Implement the agreed hierarchy using existing components and styling wherever possible.
- Keep the first screen concise and human; avoid product-sales framing and shopping-list presentation.
- Ensure primary navigation works in English and Spanish.
- Fix the known English /updates route returning 404 by pointing it to the correct existing updates/wall destination or implementing a proper route; verify canonical and language-switch links.
**Acceptance:** routes return expected content/status; first-time visitor can explain the page purpose; no unrelated redesign.

### W4 — Ways to help and needs detail — CLOSED
- Put simple help options first; move detailed shipping/carrier/battery/rate research to secondary guidance or expandable detail.
- Keep all genuine needs, with status and evidence labels.
- Show power station and panels as one system while allowing separate purchase sequencing when compatible.
- Clarify mobile need without headphones.
- Confirm every product, route, price, local availability or shipping statement before publication.
**Acceptance:** visitor can distinguish current need, work-enabling option and long-term idea; no unsupported logistics promise.

### W5 — Transparency and updates
- Verify ledger data source and empty/error/loading states.
- Add a clear empty state when there are no verified records; never fabricate receipts or totals.
- Make update pages show genuine dated entries when available and an honest empty state otherwise.
- Correct broken /updates links and EN/ES parity.
**Acceptance:** no indefinite loading; empty and error states are distinct; only evidence-backed records appear.

### W6 — Mobile, accessibility and production acceptance
- Inspect live site at Android-sized viewports and, where possible, on the owner's physical Android device.
- Check contrast, text hierarchy, image order/loading, navigation, links, forms, focus, keyboard and Spanish parity.
- Test slow-network behavior; essential content must remain understandable if images load slowly.
- Run relevant repository tests/build and inspect final diff.
- Commit approved changes directly to `main` as requested; verify the actual Cloudflare production deployment and live routes.
**Acceptance:** tests pass; production release is verified; no approved media or unrelated features were damaged. Owner performs final physical Android acceptance.

### W7 — First audience validation (owner-authorized now; synthetic review follows implementation)
- The initial Texas retired-person reference has already informed the design recommendations. The owner has now explicitly authorized a review from the perspective of a financially stable, high-income Google software developer. Run only this requested lens after the bilingual story update; do not infer that the reviewer represents all visitors.
- Test comprehension of the person, purpose, current needs versus long-term possibilities, uncertainty and voluntary choices.
- Do not test whether they would buy Bvelt, simulate donations as real, submit forms or trigger side effects.
- Record findings as hypotheses, not real human validation.
**Acceptance:** specific comprehension problems become bounded fixes; no endless redesign loop.

### W8 — Real-world distribution experiments (separate opt-in stage)
- Research relevant communities/channels and their rules.
- Prepare small, truthful EN/ES posts aligned with the personal story.
- Publish only through authorized channels and platform rules; no paid reach or unsolicited mass outreach.
- Review actual responses and opportunities; adjust based on evidence.
**Acceptance:** every experiment has audience rationale, verified publication result and outcome note.

## 13. Protected work and non-goals

Do not redo or undo approved Leonardo website illustrations, authentic owner-supplied photos, existing working Companion/contact infrastructure, completed deployment/styles/mobile navigation, or completed Companion phases C0–C3 and the first shipped C6–C10 slice. Consult the Companion specification for genuine remaining operational checks.

Do not make Bvelt the center of Paintcoder; make “vibecoder” the public identity; delete authentic needs because there are many; split the solar power station and panels into competing needs; add headphones/earbuds to the mobile need; claim ownership of equipment or achievements without verification; create a daily posting schedule; replace real photos with generated people/scenes; or reopen completed audits without a reproducible defect or new evidence.

## 14. Completion and change control

- One bounded work item at a time; update this plan when an item is genuinely complete.
- A completed item stays closed. Reopen only for a reproducible defect, new contradictory evidence, changed owner fact or explicit owner request.
- Keep canonical facts synchronized with AGENTS.md, the handoff and Companion knowledge where relevant.
- Do not claim an image was preserved, a page fixed, a post published, a form tested or a deployment completed without checking it.
- Do not materially change the owner's story or financial targets in public copy without owner approval.
- The next persona review requested by the owner is a separate later exercise, after implementation and the Texas-retired-person evaluation. Do not mix persona lenses into this first build.


## 12A. Requested perspective review — completed

**Lens:** a financially stable, high-income software developer at Google, with savings and reliable access to international banking and digital services. This is a single design lens only; it is not a demographic claim, a donor forecast or evidence from a real visitor.

**What the visitor understands:** Rainer is a real person in Nueva Gerona who paints houses, teaches himself software development and is trying to build a more independent life. The constraints are concrete: CUP income versus foreign-currency costs, no automatic access to international cards or supported platforms, unreliable connectivity, the extra island logistics, and the pandemic-era Shopify experience. The request is for a chance to build through his own work and some stability if a project fails—not for a guaranteed Bvelt investment or for someone else to build his future.

**Trust signals:** authentic work photographs; a specific and internally consistent account of the Shopify setback; the salary example clearly labeled as one family example rather than a national statistic; Bvelt's lack of paying customers stated plainly; no fixed fundraising total without verified costs/routes; no fabricated ledger activity; and clear statements that help is voluntary and not tax-deductible.

**Action clarity:** the visitor can read the story, review grouped practical needs, contact Rainer before buying or shipping, offer a useful item or expertise, share the page, or ask about a confirmed payment route. The help guide makes clear that direct purchases and shipping must be checked first.

**Material weakness fixed:** before this pass, the strongest explanation of unequal access was buried in a collapsed chapter. A short bilingual preview now introduces that barrier in the story section and links to the full account. Hero metadata also no longer foregrounds the exploratory small-business idea.

**Intentional trade-offs, not defects:** there is no single current total because prices, compatibility and delivery are not fully verified; non-crypto payment routes require private confirmation. A cautious visitor may contact Rainer before acting. Do not invent a target or promise a payment route just to reduce that friction.

**Conclusion:** the candidate page communicates a credible personal story without turning Bvelt into a sales funnel or using guilt. No broader redesign is recommended. The review is complete; do not run more persona simulations unless the owner asks.

**Release caveat:** QA passed on commit 19a05aa58ca190f829b8c04466d9cd03a9f79504 (run 49692604344). The GitHub deploy wrapper skipped its actual deploy step because its Cloudflare credentials are not configured. Cloudflare's latest observed production deployment predates this content commit. The new story must not be described as live until the full static-assets deployment is independently verified.

## 13. Historical implementation — 10,000 USDT relocation goal (superseded 2026-12-18)

The owner clarified that the page must not make a long-term objective a prerequisite for receiving help. A small contribution can help with food or another immediate need now. That is a meaningful outcome in itself, even if it does not buy equipment or permanently change the owner's circumstances. Recurring support may also provide breathing room to keep developing software or pursuing another workable path, without assuming Bvelt will succeed. Keep immediate support visible and welcoming; do not suggest that only large contributions matter.

A discreet, expandable section on the Ways to Help page may offer a second motivation for visitors who want to contribute to a shared longer-term objective: an initial personal goal of **10,000 USDT** to explore the possibility of leaving Cuba and establishing himself somewhere with reliable electricity, internet and normal access to international payment services. Keep it secondary and collapsed by default. Do not place this amount in the homepage hero, make it the site's identity, or replace the existing needs and payment options.

This figure is an aspirational target, not a verified migration budget, guaranteed route or promise that the owner can relocate. Do not claim that 10,000 USDT is sufficient until destination, legal pathway, documentation, travel, initial accommodation and living costs have been researched. The owner would remain responsible for deciding among lawful, viable options; the page must not imply a visa, job or successful new start is guaranteed.

### Contribution attribution and progress counter

- Long-term goal contributions are USDT on BNB Smart Chain (BEP-20) only. Keep the existing BTC and other support routes available for general personal support.
- The current public USDT address also receives general personal support. Therefore, the transaction hash and an explicit private designation from the contributor are required before an incoming transfer can be assigned to the long-term goal. Never guess based on amount or timing.
- Do not display a zero balance, a percentage or a progress bar until the existing wallet history has been reconciled and a verified starting baseline is established. The initial page copy should say that no verified running total is published yet.
- After the baseline, publish only the aggregate of received, confirmed and explicitly designated transfers. Update after verification; never count pledges, screenshots without transaction confirmation, pending transfers or ambiguous deposits. Protect supporter identities and transaction privacy where practical.
- If an incoming transfer cannot be attributed confidently, leave it as general support and do not include it in the goal total. If a total cannot be reconciled, state that progress is not verified.
- Do not imply funds are held in a separate wallet or legally ring-fenced when the same public address is used. If a separate wallet is introduced later, it requires the owner's explicit approval and a verified address.

The emotional design should let both motivations coexist without competition: a small contribution may help today, while a person who wants to participate in a larger goal can help build a longer-term possibility. No guilt, false urgency, donor leaderboard, reward, investment return or guaranteed outcome.

## 14. Current implementation batch — secondary goal

- [x] Keep the homepage's central story, current support paths and no-general-target presentation unchanged.
- [x] Add a collapsed bilingual long-term-goal section beneath the existing wallet information on the Ways to Help pages.
- [x] Clarify that small contributions for food and immediate needs remain valuable and independent of the long-term goal.
- [x] Set 10,000 USDT as an aspirational secondary goal, not a verified cost or guarantee.
- [x] Define transaction-hash attribution and verification rules before publishing a running total.
- [x] Add a small JSON source of truth and a dependency-free renderer so a verified aggregate can update the progress display without changing page markup.
- [x] Initialize the data source with a null verified total; the page explicitly says no running total has been published and does not display a false zero.
- [ ] Reconcile the existing USDT wallet history with the owner before publishing any starting balance or progress bar.
- [ ] Verify bilingual rendering and responsive behavior on the owner's Android device.
- [x] Complete the full-assets Cloudflare deployment and verify the active production version and live English/Spanish assets. Physical Android acceptance remains with the owner.


### Progress data maintenance

The public aggregate lives in `data/long-term-goal.json`; `js/long-term-goal.js` reads it on the English and Spanish help pages. Keep `verifiedTotal: null` until the wallet history is reconciled. After the owner confirms an incoming transfer's transaction hash and explicitly designates it for the long-term goal, verify the transfer on BNB Smart Chain, update the aggregate and `updatedAt`, and commit the JSON change. Do not expose donor identity or transaction details on the public page. The script will display the aggregate and progress meter only when `verifiedTotal` is a valid number.


### Recurring personal support (not a subscription)

The English and Spanish help pages now explain that occasional repeat contributions can provide breathing room to continue software development or pursue another workable path while building stability. This is voluntary, not a subscription, membership, investment or obligation. Do not imply Bvelt will succeed or that a recurring contribution buys a guaranteed outcome. Keep this explanation alongside immediate support, not as a competing campaign or separate payment product.


## Latest owner-approved conversion and content direction

The owner has approved a more direct, emotionally intelligent experience. This supplements the completed W0–W7 content pass; it does not reopen those audits or authorize deleting the story.

### Strategic rules
- Be persuasive, not apologetic. Honesty is the foundation, but a page can be truthful and still fail if the ask is hidden, the first screen is generic or the next action is unclear.
- Lead with the distinctive true hook: Rainer paints houses in Cuba and also builds software from his Android phone. Do not add an unverified “at night” claim.
- The first-screen CTA should clearly lead to ways to help. A secondary link may lead to the full story.
- **Use a direct, confident ask:** identify the real person and work; explain the practical improvement being pursued; name useful ways to participate (small immediate support, suitable goods or local purchases, work-enabling tools, advice, introductions, opportunities or sharing); point to verified contact/help routes; then leave the choice voluntary. Do not apologize for asking, bury the invitation in disclaimers, imply that small help is worthless, or promise an outcome.
- Bring the concrete needs/ways-to-help section closer to the hero. Remove duplicate navigation blocks where the main navigation and section anchors already do the job.
- Shorten the homepage through hierarchy, concise previews and removal of repeated navigation—not by deleting chapters, history, owner-confirmed facts or useful needs.
- Preserve the five real documentary photographs and their existing focal points. Preserve all approved Leonardo illustrations, including laptop/workstation, phone/connectivity, solar/power, motorina, everyday essentials, home and planning concepts. Give every Leonardo illustration a visible “Illustrative image” / “Imagen ilustrativa” label.
- Keep the holiday/year-end note lower on the page and temporary. Do not move it into the hero. Remove or revise it after its stated expiry; the evergreen page must stand without it.
- Treat visitor motivations broadly and respectfully: empathy, curiosity, identity, purpose, satisfaction, recognition, belonging, interest and the wish to make a tangible difference. Never profile presumed wealth or exploit vulnerability.
- Do not use defensive disclaimers as the emotional center. Clearly state the work, the real needs, the possible ways to participate and the freedom to decide.

### Responsive acceptance criteria
Check the English and Spanish homepages at narrow mobile (320–390 CSS px), common mobile (390–430 px), tablet and desktop widths. Verify hero and CTA hierarchy, no horizontal overflow, readable contrast, no floating Companion overlap, no image distortion/crop changes, visible illustrative labels, section order, and desktop balance. Verify the actual deployed Worker version and live pages after release. Record physical Android acceptance as pending until the owner confirms it.

### Bounded implementation batch — current
1. [x] Update both hero hooks and CTA copy; remove apologetic hero language.
2. [x] Move practical needs closer to the hero and remove redundant homepage navigation cards without deleting story content.
3. [x] Add visible bilingual labels to all Leonardo illustrations without replacing or editing their source assets.
4. [x] Verify EN/ES parity, responsive CSS source rules, accessibility and existing links.
5. [x] Run available QA, commit directly to main, deploy through the authorized Cloudflare connection, and verify live production content and responsive CSS. Rendered viewport screenshots remain outstanding.
6. [ ] Ask the owner for physical Android confirmation; do not mark it complete remotely.


## Release record — help-first homepage implementation

The owner-approved first implementation batch is committed to `main`.

- Main implementation commit: `031cb3031be7427fc84db2855348aab6192f94ca` (final bilingual hero-test alignment; preceding homepage and CSS commits: `12adce2709b882ae71c647eae0a1c167c1b5fddd`, `ac3af2f0542d85d1a2ceaed19946e96bc2786caa`, `66bbf4d7ef6b8f4eefd9a5a839216d619d31f26c`).
- Updated English and Spanish hooks to state that Rainer paints houses in Cuba and also develops software from his Android phone. The primary CTA leads directly to ways to help; the secondary link leads to the story.
- Moved the existing seven-need section directly below the hero and removed only the redundant three-card orientation strip. The story chapters, real-photo gallery, Bvelt context, temporary holiday note and all need details remain.
- Added visible bilingual labels to all 12 Leonardo illustration occurrences per homepage. Original image URLs, alt text and image focal-point rules remain unchanged.
- Preserved all seven existing personal-photo references per homepage, including existing gallery/story repetitions. No personal photo or approved Leonardo asset was deleted, regenerated or replaced.
- Updated `tests/site-experience.test.mjs` to validate help-first order, preserved story navigation, new hero copy and visible illustration labels.
- GitHub Actions QA run `49709528269` completed successfully: browser/Worker syntax, deterministic tests, Wrangler validation, full D1 migration application, local Worker startup, Companion HTTP smoke test and static-assets build/dry-run all passed.
- Cloudflare deployment history independently confirms the current active deployment is `f13f98a9-96fc-48ce-9697-fb47217cc44b`, Worker version `5ea53a67-5481-4b79-bb01-1880b4fd5757` (#296), with 100% traffic. Earlier rollout of the batch began at deployment #291; subsequent Wrangler deployments #292–#296 are recorded in Cloudflare history.
- Latest GitHub Actions QA run `49709985437` completed successfully after the documentation and test alignment. The earlier stale run `49709409617` failed because it executed before the updated assertions landed; it is superseded by the successful latest run.
- A fresh production extraction of both `/` and `/es/` confirms the updated bilingual hero, primary “See ways to help” / “Mira cómo puedes ayudarme” CTA, and practical-needs section immediately after the hero. The live stylesheet includes the illustrative-image label styling and mobile (≤680px), tablet (681–980px), and desktop (≥981px) breakpoint rules.
- Source and live-content checks are complete. Rendered screenshot inspection at narrow mobile, tablet and desktop viewport sizes has not been completed with the available non-metered tooling, and physical Android acceptance remains with the owner. Do not claim either visual step is complete until actually inspected and confirmed.


## 15. Conversion, audience uncertainty and real-world learning — owner-approved

This section refines distribution strategy without creating another demographic/persona taxonomy or reopening the completed W0–W7 website pass.

### Audience reasoning: keep hypotheses separate

The owner has clarified two important distinctions:

1. People connected with Cuba may understand the practical mechanics and constraints of helping—sending money, buying goods, shipping and last-mile delivery to Isla de la Juventud. That can make relevant contexts promising to test. It does not mean Paintcoder should be presented as a Cuba-only campaign, nor that Cuban identity predicts willingness or ability to help.
2. People who are starting to learn software or build projects may be inspired by Rainer's example. The story can demonstrate that meaningful work is possible with very limited resources and may encourage them through their own frustrations. But inspiration is not the same as practical capacity or willingness to help. Do not rely on beginners as a primary source of contributions.

These are hypotheses, not audience facts. Do not expand them into a fixed list of target demographics, infer wealth or generosity, or exclude people who do not fit them. The real audience may surprise us. Keep the personal story and invitation consistent; test relevant contexts and let actual responses determine where to invest effort.

### Ask clearly, without apologizing or applying pressure

Paintcoder must not confuse dignity with reluctance to ask. The invitation should be direct and confident while remaining voluntary.

A first-time visitor should understand:
- Rainer is sharing his real situation because he is looking for practical help and opportunities to improve his life and working conditions.
- There are several useful forms of participation; a modest contribution or practical offer can matter today and is not inferior to funding equipment.
- Help can include a contribution, an appropriate item or purchase, useful advice, an introduction, an opportunity, practical assistance or sharing the story.
- The visitor can ask questions, decide freely or leave. There is no guilt, urgency, debt, investment return or promised outcome.

Do not frame the invitation as a transaction where a supporter receives a financial or material benefit. The meaningful value is the voluntary opportunity to make a tangible difference and, where appropriate, follow honest updates about what happened.

### Keep the story hook and the help hierarchy distinct

The distinctive opening remains the true combination of painting houses in Cuba and developing software from an Android phone. It is the human hook, not a claim that every visitor must be interested in technology.

The help experience must still make room for immediate everyday needs, work-enabling tools and longer-term possibilities. Do not make a laptop or any single aspiration the only meaningful form of help. Conversely, do not turn the homepage into a list of basic necessities or erase the technology/work story. The story attracts attention; the help page explains the range of practical choices.

### Measure the path, not vanity metrics

Use privacy-conscious, zero-cost measurement where possible. Separate:
- **Attention:** impressions and reach.
- **Discovery:** visits, source/referrer and aggregate country/device where available.
- **Interest:** story engagement and visits to Ways to Help.
- **Intent:** contact, payment-route and practical-help clicks.
- **Conversation:** genuine replies, questions, introductions and offers.
- **Realized help:** confirmed contributions, goods, services, opportunities and completed outcomes.

Never describe impressions as people, clicks as donations, messages as confirmed support or offers as received goods. Connector reporting can lag or omit recent posts; record the reporting window and coverage limitations before drawing conclusions. Do not collect unnecessary personal data.

### Bounded next stage: conversion and distribution validation

The next work is not another redesign or another large generic posting batch. Complete the operational checks and learn from a small number of experiments:

1. Verify the contact form end-to-end, including receipt and ability to respond.
2. Verify each publicly presented payment route and its instructions without making a transfer or exposing credentials.
3. Add or confirm measurement for page visits, referral sources, help-page visits and meaningful action clicks, using existing free infrastructure where possible.
4. Align social profiles with the already approved Paintcoder identity only after explicit owner approval for profile edits. Do not silently rename accounts or change security settings.
5. Run a small number of distinct, truthful distribution experiments. Each should have a clear context, message, destination and measurable action. No paid reach, unsolicited DMs, mass outreach or rule-breaking group posts.
6. Review actual responses and update channel assumptions. A channel may be valuable for inspiration, practical logistics, advice, opportunities or direct help; it need not produce every outcome.

**Completion standard:** the page communicates a clear ask; contact and payment instructions have been tested; meaningful actions can be measured; profile identity is coherent where approved; and at least one real-world distribution experiment has been evaluated using actual responses rather than assumed audience behavior.

This stage does not reopen W0–W7 or require a broad redesign. The former 10,000 USDT relocation target is removed from the public page and must not be revived. Keep all work within the zero-cost/no-card constraint.


## 16. AI accessibility and conversion readiness — 2026-12-16

The homepage and Spanish homepage were extractable by an external web-reading service. The Worker does not branch on user-agent or block bots, and the homepage has no noindex. The earlier selective crawler policy described in this historical note has been superseded. The current live robots.txt permits all crawlers by default and disallows only private/admin routes. This does not guarantee every AI provider can fetch the site; provider-specific errors still require separate diagnosis. A web-reader result was an indexed snapshot two days old, not a fresh production HTTP check.

A root llms.txt has been added with canonical EN/ES routes, a factual project summary, the approved primary markets, help options, accountability boundaries and payment-network warnings. It is an optional discovery aid, not a universal crawler standard and not a bypass for robots rules.

Forminit's live status check: Paintcoder Contact is active/public, no domain restriction, zero issues in the last 30 days. One successful submission notification was recorded on 2026-12-14 (short Hola inquiry with ChatGPT referrer). This confirms that one notification path worked, not that a real supporter lead arrived or that a reply was sent.

Payment instructions were checked in repository source: BTC uses Bitcoin; USDT uses BNB Smart Chain (BEP-20) only. No transfer or ownership verification was performed. Zelle, Cash App and remittance are private inquiry options, not configured payment buttons.

The next stage is narrowed: preserve the expanded audience scope (US, Canada, UK, Australia, Europe broadly, and open discovery in Asia), finish AI discoverability checks, measure meaningful conversions, review the social profile mismatch only with explicit owner approval, and run controlled distribution experiments. Do not redesign the site or create another generic batch. The former 10,000 USDT relocation target has been removed and must not be revived.

### Measurement limitation discovered — 2026-12-16

Cloudflare Web Analytics currently provides page-view/performance reporting, but its official FAQ says it does not support custom events or UTM query-string reporting. Do not claim that the existing beacon measures CTA clicks, payment clicks or successful contact conversions. Forminit can confirm successful form submissions and notification delivery. Meaningful click/conversion events remain an implementation task if they are needed; use a small privacy-conscious first-party event endpoint or another genuinely free option, and do not introduce a paid service or collect unnecessary personal data.

### First-party conversion measurement — implemented

Cloudflare Web Analytics still handles page views and performance reporting; its official FAQ says it does not support custom events or UTM query-string reporting. Paintcoder now has a first-party POST endpoint at /api/analytics/event. It records only an allowlisted event type, canonical page path, referrer hostname, Cloudflare country code and timestamp. Events cover help CTA clicks, contact clicks, payment-options section visits, wallet-copy clicks and successful contact-form submissions.

Privacy and abuse controls: same-origin validation, strict event/path allowlists, a 1 KB request cap and HMAC-IP-based rate limiting using the existing rate-limit table. The event table does not store raw IP addresses, email addresses, cookies, user-agent strings or full referrer URLs. No user identity or donation amount is collected. Query D1 aggregates for reporting; do not expose raw event rows publicly. The production D1 table has been created; verify the endpoint after the matching Worker deployment before treating events as live.


## AI assistant page access — current verified state, 2026-12-16

- Live `robots.txt` permits all crawlers by default and disallows only `/admin/` and `/admin/api/`.
- Live `llms.txt` is fetchable and supplies canonical public routes and factual context.
- Public page access does not grant repository access or write permission. GitHub authentication and explicit owner approval remain required for repository changes.
- This broad policy may allow use under provider-specific search, grounding or training rules; it is not view-only access. `robots.txt` remains voluntary and does not bypass Cloudflare security or guarantee every assistant can fetch the site.


## Evidence-based motivation and release pass — 2026-12-16

The owner requested a final online review of comparable personal-support pages, human motivation and emotional decision-making, followed by implementation and deployment.

- Research is recorded in `docs/PAINTCODER_MOTIVATION_RESEARCH.md`, including GoFundMe's current individual-fundraiser guidance and peer-reviewed findings on trust, warm-glow motivation, emotional framing, identifiable beneficiaries and the limits of behavioural evidence.
- The conclusion is to improve clarity and confidence, not intensify hardship: preserve the painter + Android developer hook, real portrait, direct help CTA, practical options, honest updates and visible accountability.
- Updated EN/ES homepage meta descriptions and Open Graph descriptions so link previews communicate the distinctive personal story and voluntary practical invitation.
- Updated EN/ES Ways to Help page titles and descriptions to refer to helping Rainer directly rather than an impersonal “someone in Cuba”.
- Corrected `llms.txt`: removed stale headphones and unapproved health-needs references.
- No fixed goal, donor tiers, invented progress, donor rankings, urgency, guilt, social proof or further generic posting batch was added.
- No social profile name, biography, security setting or Facebook Page identity was changed. The connected Facebook Page remains “Things I Think”; it is not safe to publish Paintcoder campaign material through that identity until the owner resolves it.

### Final release gate
- [x] Bilingual homepage and help-page metadata updated.
- [x] AI-readable facts aligned with approved current needs.
- [x] Evidence review and actionable strategy documented.
- [ ] GitHub QA for the final content/documentation commit.
- [ ] Cloudflare deployment and live metadata verification for that commit.
- [ ] Physical Android visual/tap acceptance (owner-side).
- [ ] First real same-origin analytics POST (requires a natural interaction).
- [ ] USDT wallet-history reconciliation (owner-side; do not publish progress before verification).
- [ ] Social profile identity decisions (owner-side approval).

The final four owner-side checks are not reasons to invent evidence or make risky account changes. The metadata/content release can be deployed independently once automated QA passes.


### Deployment status correction — 2026-12-16
- The final content and documentation commits passed automated QA (run `49890900041`, all steps successful).
- GitHub's Deploy Paintcoder workflow (run `49890918713`) did not publish them: the deploy job found both `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` missing and skipped the Wrangler deploy step. Its overall green status was misleading; do not treat it as a production release.
- The deploy workflow has now been corrected to fail visibly when those credentials are missing and to avoid shell backtick substitution in its instructions.
- The latest confirmed production Worker remains version #319 at 100% traffic. The final Ways to Help Open Graph/Twitter metadata changes are committed but await a successful full Wrangler deployment.
- Required release action: add the `CLOUDFLARE_API_TOKEN` repository secret and `CLOUDFLARE_ACCOUNT_ID` repository variable in GitHub, then rerun Deploy Paintcoder. Never put the token in chat or source control.
- Do not attempt a partial Cloudflare static-asset upload; it risks replacing the full asset manifest. Keep the full build-and-deploy pipeline.

The evidence review and code changes are complete. Production release is **blocked only by missing deployment credentials**, not by QA.


## Homepage needs hierarchy correction — 2026-12-16

The bilingual homepage now follows the approved three-horizon order: **living better now** (everyday essentials, phone and flexible help), **work and practical independence** (computer, integrated solar-power system and connectivity), then **longer-term independence** (motorina under evaluation). The first group is open by default so everyday stability is visible without extra taps. The numbered cards follow display order only; an explicit note says these groups are not a fixed priority ranking or simultaneous fundraising campaigns. This reconciles the public homepage with the research and the canonical need framework without deleting any confirmed need or inventing a target.

## Production deployment note — 2026-12-16

Cloudflare's Workers API independently confirms Paintcoder deployment `88556694-26dd-429f-bd1f-efb680e2d9f4`, version `35caa56e-bc8e-4bc9-b1e9-aa65b138ab95` (#323), at 100% traffic, created 2026-12-16 20:00:53 UTC. It followed main commit `278d18d3488c4420cec0b0d738f9db7e4a71954e` by about 68 seconds. The later homepage hierarchy release is also confirmed: main commit `feb56fe18377258f70f52ecca2c6f54ebc02aa2a` passed QA run `49894497678` (all 13 steps) and was followed about 12 seconds later by Cloudflare deployment `d43521bf-d4d8-4018-863d-694fed131e86`, Worker version `015c6e4a-b6a8-4095-ab44-9435c4b66ef3` (#324) at 100% traffic. This confirms the existing main-to-Cloudflare automatic deployment path. Cloudflare's version metadata does not expose a Git commit SHA, so retain the timestamp association rather than claiming a direct SHA mapping. The redundant GitHub `Deploy Paintcoder` credential-gated wrapper has been removed. Do not ask the owner for Cloudflare tokens or reintroduce that gate.


### Distribution readiness review

The live English/Spanish homepages and both Ways to Help pages have been freshly fetched from production and return HTTP 200. The current copy leads with the house-painter + Android software story, preserves everyday essentials, treats the power station and compatible solar panels as one system, keeps the small-business idea exploratory, and does not show the superseded US$2,000 headline or TRON payment route.

Current channel evidence is still too small to validate the intended audience. Facebook reach has increased, but the Page identity is mismatched and the connector reports no new follows or page views. Instagram's most visible recent Reel reached beyond the existing follower base but generated only one interaction. Pinterest is not yet a clean Paintcoder channel because its profile links to an unrelated domain and carries legacy product pins. YouTube is too small to prioritize. Google Search Console has almost no search exposure and GA4 has no data.

**Decision:** do not rebuild the website or create another bulk posting batch. Resolve the account identity decisions, then run three small, distinct organic tests: (1) the real painter + Android workday for broad discovery; (2) established professionals for practical introductions, equipment and collaboration; (3) early-career developers for inspiration and sharing, without asking beginners for money. Keep the international scope open and judge by real conversations and useful outcomes.


## Owner-confirmed audience and participation correction — 2026-12-16

The direct-outreach strategy in [docs/PAINTCODER_DIRECT_OUTREACH_STRATEGY.md](PAINTCODER_DIRECT_OUTREACH_STRATEGY.md) is authoritative for audience acquisition and the voluntary invitation. Cuba is personal context, not the audience filter, campaign justification or claim to represent a population. Do not default to Cuba-specific NGOs, charities, grant programmes, aid platforms or institutional gatekeepers. The intended prospect is an individual who may freely choose to help: wealthy people, public figures, entrepreneurs, retired people in the US/Australia/UK/Europe and elsewhere, established professionals, or an ordinary person with means and inclination. Do not infer generosity from nationality, age or wealth; use public signals and legitimate public contact channels.

The owner's intention is deliberately audacious: he wants a better life and is openly asking whether someone might choose to participate. No contribution creates any obligation, challenge, task, deadline, milestone, deliverable, promised result, reward, repayment, fixed purchase or donor control. Updates are voluntary. This correction supersedes older audience wording in this experience plan wherever it might suggest that Cuba-specific aid or institutional programmes are the primary route. The website should make the no-conditions rule clear and visible.

## W7 — Owner story correction and unconditional invitation — 2026-12-16

The owner clarified that Paintcoder must not be positioned as a Cuba aid appeal, poverty comparison, charity case, or fundraising campaign. The story leads with the house-painter/software-builder identity and the owner's audacity in inviting the world to connect with his story. Cuba is context, not the reason anyone owes help.

Public English and Spanish pages were revised to remove the salary comparison, fried-egg holiday appeal, local house-price estimate, US$5,000 business budget and 10,000 USDT relocation target. Practical needs are now presented as possibilities, not purchases promised to contributors. No conditions, tasks, challenges, deadlines, public performances, promised results, repayment, public acknowledgements, scheduled reports or influence are attached to contributions. Updates and support notes are voluntary. Contact copy no longer promises a reply.

The direct prospect research is documented in docs/PAINTCODER_PROSPECT_RESEARCH.md. No outreach has been sent. The strongest first story contact identified is Brandon Stanton; Simon Squibb/HelpBnk is a secondary thematic route. Dean Simes is a possible Sydney human connection, not a verified donor.

QA note: the site acceptance tests were updated, but the latest workflow and production deployment must be checked before claiming this work is fully verified. Older references in this plan to an active 10,000 USDT goal, a US$5,000 business target, or public financial reporting are superseded by this owner correction.


## Canonical owner directive — direct support is the objective (2026-12-17)

This directive supersedes any older wording that frames Paintcoder mainly as a story people should admire, a conventional founder profile, an ethical charity appeal, or a Bvelt sales funnel.

**The central proposition is deliberately audacious and direct: the owner is asking the world to help him live better.** He is not asking for applause, sympathy, compliments, or engagement as substitutes for material help. The page must make the ask visible and understandable, not bury it beneath a polished biography or business pitch.

The work already created is the credibility/context for the ask: he has demonstrated that he can learn, build software and create useful things under severe practical constraints. AI makes the possible range of future work unusually broad: with a suitable laptop/computer, reliable electricity and connectivity, he could improve what exists and continue creating other products and experiments as ideas arise. Do not over-promise what any tool will achieve, but do not artificially narrow the future to the current product either.

### Bvelt must not be used as a proxy promise
- Bvelt currently has **no paying customers** and no validated commercial traction. Say this plainly when relevant.
- Do not put Bvelt at the centre of the support appeal, describe it as a likely source of personal income, or imply that a $49/month subscription (or any purchase) will resolve the owner's living needs.
- A visitor seeing a product price could reasonably infer that Bvelt is already a viable business and that sales will finance the listed needs. Avoid that misleading association. Keep product pricing and personal support clearly separated; do not use Bvelt pricing as the support ask.
- Bvelt may appear as one example of something already built and something that can be improved, alongside the owner's ability to create future projects. It is evidence of capability, not a forecast of income.

### Editorial and conversion rules
- Put the direct personal request and what it could change near the top, in plain language. The page exists to invite material support, not merely to collect applause for a story.
- The story supports the ask; it does not replace it. The call to action must lead to an actual voluntary support path, not only to more biography or social engagement.
- State the real practical priorities: better living conditions and day-to-day flexibility; work computer/laptop; reliable electricity and connectivity; ability to improve current projects and create new ones. Explain that contributions may support both living needs and work capacity, without promising fixed allocations or results.
- Be candid about no customers, no paid-ad budget and lack of access to card-required services. Do not dramatize these facts into a pity narrative or present a “lucky break” as guaranteed.
- Keep the owner's audacity and unconventional approach. Do not automatically sanitize the request into conventional startup, charity, nonprofit or institutional fundraising language.
- Never make the visitor feel that praise, sharing or a product subscription is equivalent to the requested material help. Optional sharing/advice can be secondary, not the main conversion goal.
- Do not imply a registered charity, tax-deductible donation, investment, equity, repayment, guaranteed outcome or obligation.

Before proposing copy, page structure, SEO, social content or conversion changes, check this directive. If the proposed work makes the story more admirable but the actual support ask less visible or less actionable, it is moving in the wrong direction.


## Production completion — 2026-12-17

This section supersedes the earlier deployment-preparation notes above.

### Live experience
- English and Spanish homepages lead with the direct request: “I want the world to help me live better” / “Quiero que el mundo me ayude a vivir mejor”, with practical support rather than applause as the explicit objective.
- English and Spanish help pages now open with a direct support request and a CTA that jumps to the actionable money/support options (anchor: #money-options).
- English and Spanish Android-built story pages present the direct ask, explain the practical needs, distinguish personal support from buying Bvelt, and state that Bvelt has no paying customers.
- Public Bvelt copy no longer proposes Google Places/Maps APIs or paid Google Maps as a dependency. It prefers free/open data sources where they meet the need and rejects paid APIs that do not fit the project's access or budget constraints.
- Home, help and story page titles/descriptions/social metadata now reflect the direct practical support request. Canonical URLs and reciprocal language alternates remain in place.
- The sitemap returns HTTP 200 and contains 12 canonical URLs, including both language variants of the story and support pages.
- IndexNow run 183 completed successfully after the final story metadata update.
- Production route checks for the English/Spanish homepages, help pages, story pages and sitemap returned successfully with no fetch errors.

### Deployment and validation
- PR #90 is merged into main; no open pull requests remain.
- The active Cloudflare Workers Builds GitHub connection watches main and runs npx wrangler deploy (all paths included). This is the production deployment path; a repository CLOUDFLARE_API_TOKEN secret is not required for this connected build integration. Earlier notes suggesting deployment was waiting for that secret are superseded.
- Final observed Cloudflare deployment: source wrangler, deployment e48e9674-c14c-4c51-b121-32db01522036, version 85292ba7-b76a-4049-91c9-bc92b4eb31f9, 100% traffic. Workers Build 618445b4-3c8e-46cf-8e4e-f39c6a714cb0 completed successfully.
- All existing production bindings were retained: AI, Assets, D1, Companion feature flag, encryption/session/rate-limit secrets and configured AI-provider secrets.
- QA run 865 passed: Worker/browser syntax, deterministic tests, Wrangler config, complete local D1 migration history, local Worker start, Companion HTTP contract, bilingual route/sitemap smoke tests and Wrangler deploy dry-run.
- The new direct-support page assertions and the open-data/no-paid-Google-Maps assertions are part of the test suite.
- Social distribution and starter-pack documents were updated to match the direct support objective. Those are drafts only; no new social posts, profile edits or Pinterest changes were published in this continuation.

### Remaining operating rules
- Keep the direct material support request as the primary conversion. Do not replace it with admiration, engagement, a Bvelt sales pitch or a conventional founder/charity narrative.
- Keep Bvelt as evidence of what has been built, not a promised income source. It has no paying customers; the US$49/month price is not a personal support mechanism.
- Do not publish new social content or edit existing profiles/history without approval of the exact content, destination, media, timing and settings.


## Owner directive — direct, audacious personal ask (TOP PRIORITY · 2026-12-17)

This is the controlling editorial and conversion rule for the website. It supersedes older copy that made Paintcoder sound apologetic, defensive, charity-like or more interested in being admired than receiving practical help. Read the matching **Ask strategy — TOP PRIORITY** section in [AGENTS.md](../AGENTS.md) before proposing copy or implementation.

- Core line: **“I paint houses. I build software. I want the world to help me live better.”** State the ask plainly. Rainer asks because he wants a better life, not because the page should portray desperation or extreme poverty.
- Facts for the story: Nueva Gerona, Cuba; house painting; software built mainly from Android; electricity roughly three hours a day and internet sometimes around 200 kb/s (approximate and variable); very few teeth left (keep this in the fuller story, not as a homepage hook or medical emergency appeal).
- Remove repeated defensive language and apologies. One concise transparency statement is enough: personal project, not a registered charity, not tax-deductible.
- Put immediate needs in view: food and daily expenses, flexible money, clothes and shoes, laptop/computer, reliable electricity/solar power, internet/data and motorina. Include direct money, goods and contact paths near the top.
- Small help can make a difference today by helping with food or an everyday expense. A larger US$5,000–10,000 aspiration could allow Rainer to investigate a small buying-and-reselling business in Havana or a modest home. This is not a verified budget or proof that either option can be completed for that amount; keep both possibilities exploratory and separate. The older 10,000 USDT relocation idea and previous USD 7,000–10,000 / USD 20,000 home-price estimates are superseded; do not use them as current goals or verified prices.
- Use first-person intentions, not guarantees. No promised income, profit, employment, property purchase, relocation, repayment or fixed allocation.
- Do not stereotype visitors or presume their ability or motive. Curiosity, personal connection, gratitude and optional recognition may be valid motivations, but no benefit or recognition is promised.
- Preserve the full history, documentary photos and approved Leonardo illustrations. Keep visible “Illustrative image” / “Imagen ilustrativa” labels.
- English and Spanish must offer the same needs and working actions. The temporary year-end note stays through 2026-12-31 and must be removed after that date.
- Acceptance: homepage communicates the direct ask and actual needs; BTC/Bitcoin and USDT/BNB Smart Chain (BEP-20) instructions are correct; wallet copy works; item/contact paths work; no fabricated target/progress; mobile and desktop routes are checked; production deployment is independently verified.

**Anti-regression rule:** Never “improve” Paintcoder by making the request softer, burying payment options, replacing material support with applause/shares, or adding repeated disclaimers. If a proposed change makes the story more polished but the actual ask less visible or actionable, reject it.


## Production closeout — conversion and contact improvements (2026-12-17)

- Added a first-screen “Message me directly” action to the English and Spanish homepages, linking to the real contact form section. The primary help CTA remains the main action.
- Removed repeated power-cut/connectivity wording from the bilingual contact introductions without promising a response time.
- Extended conversion tracking so direct email, Telegram, WhatsApp and contact anchors are recorded as contact clicks. A valid contact-form submission is also recorded as `contact_click`; it is not counted as a successful delivery because the current Forminit flow has no verifiable success callback. Wallet copy, help CTAs and payment-options clicks are tracked by the browser script. Share clicks are recorded only by the Worker response enhancer; do not add a second listener that double-counts them.
- Added regression tests for the direct contact actions, bilingual copy and contact-link tracking.
- Confirmed that the tracking table currently contains no recorded conversion events. This does not mean there have been no visits; it means no supported conversion interaction has been recorded in that table. Cloudflare Web Analytics and Search Console measure different things.
- Physical Android acceptance remains an owner-side check. Remote HTML inspection cannot certify how the live page feels on the owner's actual phone.


## Final deployment verification — 2026-12-18

- [x] Generated HTML module rebuilt from all four canonical page files; equality regression test added.
- [x] GitHub QA passed for the final code commit.
- [x] Cloudflare build and production deployment succeeded; new version received 100% traffic.
- [x] English and Spanish production homepages returned HTTP 200 and exposed the new first-screen direct-contact actions.
- [x] Live conversion analytics script returned HTTP 200 and contains direct-contact event recognition.
- [ ] Owner-side visual tap test on the actual Android phone remains optional; remote browser inspection cannot certify physical-device layout.


## Search visibility status — 2026-12-18

- Search Console inspection confirms the English homepage is indexed; the Spanish homepage and both help pages remain unknown to Google and un-crawled.
- The 12-URL bilingual sitemap has been downloaded by Google but is still pending processing with zero errors and zero warnings.
- Search Analytics has only a tiny initial sample: 2 impressions, 0 clicks in the returned 28-day data. The connector trial cannot provide a 90-day history.
- IndexNow notification succeeded. This is not proof of indexing.
- Exact inspection links, data limitations and owner-side next actions are recorded in docs/SEO_GEO_INDEXING_STATUS_2026-12-18.md.


- [x] **W10 — conversion clarity and domain-gift path:** the English and Spanish homepages now surface non-crypto support routes (direct purchases, useful items, mobile-data top-ups and private contact) before the wallet section, with explicit recipient/arrangement verification. Both help pages now explain how someone can gift a domain while keeping registration ownership, renewal costs and maintainability under Rainer's control. The copy does not promise traffic or rankings. Existing detailed wallet/network warnings remain intact. Alt-text review found the English homepage's so-called generic illustration alts are in fact descriptive (subject and illustrative status are visible in nearby captions); no blanket replacement was needed. Repository-history cleanup and the oversized handoff document were not changed because they do not improve the visitor journey and carry a higher risk of losing useful operational context.


- [x] **W11 — unconditional personal-support framing (EN/ES):** added a dedicated section to both help pages explaining that voluntary personal support can be a gift rather than an investment, loan or purchase of a promised outcome. It states that Rainer retains discretion over priorities, with no repayment, ownership, control or milestone obligation; genuine updates may be shared as a courtesy, not as a reporting duty. The copy avoids targeting presumed wealthy people, guilt, guarantees or a relocation narrative. Added a regression test for both language versions.


## W12 — concise gift entry point and route cleanup

- [x] Add a bilingual homepage invitation that gives voluntary personal support a clear entry point without displacing practical needs or cryptocurrency options.
- [x] Keep the full legal/voluntary-support explanation on the canonical Ways to help pages; other public story/home pages use one concise link to those terms.
- [x] Remove dental hardship from the identity narrative and list dental care with practical everyday needs.
- [x] Remove the nonexistent `/transparency` aliases from Wrangler's `run_worker_first` list; `/log` remains the canonical English transparency page.
- [x] Verify automated QA and Cloudflare production deployment for code commit `758cca3b8ce866e3c6ee775cd3fa16d4139dc98d`: all QA steps passed and Worker version `1ee00ece-6f72-4c92-9897-6103307dfbda` deployed at 100% traffic. IndexNow verified the bilingual production pages and accepted the canonical URL submission.

Historical Cloudflare builds from the earlier per-file commits were superseded or skipped as newer commits arrived. The release fixes were assembled as one atomic Git commit; historical commit history was left intact rather than rewritten.

## W13 — post-release Google Search Console check (2026-12-18)

- The English homepage remains indexed (last crawl 2026-12-14; canonical matches; robots allowed; fetch successful).
- The Spanish homepage is discovered but not indexed and has never been crawled. The English help page and Android-built story, plus the Spanish help page and Android-built story, remain unknown to Google and have never been crawled.
- The sitemap is still pending, last downloaded 2026-12-14, with zero errors and zero warnings. IndexNow submission succeeded, but it does not guarantee Google crawling or indexing.
- The connected Search Console integration supports URL inspection and sitemap listing, not a request-indexing or sitemap-submit action. Do not claim indexing is fixed or trigger unsupported API work. Keep canonical URLs, internal links, hreflang and sitemap accurate; monitor Google's crawl state.


### Latest follow-up inspection after the 2026-12-18 production release

- Google now reports the Spanish homepage `/es/` as **Discovered — currently not indexed** (still never crawled), rather than wholly unknown.
- The Spanish help page `/es/como-ayudar`, Android story `/es/el-proyecto-construido-en-android` and optional-notes page `/es/transparencia` remain unknown and never crawled.
- The sitemap remains pending, last downloaded 2026-12-14, with zero errors/warnings. The site is crawlable by its public robots policy; this is still a Google discovery/crawl state, not a confirmed code-side indexing defect.


## W14 — final copy consolidation and production verification

- [x] Remove repeated priority-control and optional-update wording from the home and Android-story pages; each now points to the complete terms on Ways to help.
- [x] Reduce repeated explanations inside the help-page FAQs to short references to the personal-gift section; retain the complete declaration there.
- [x] Final code commit: `2dd4fce2a372f1984c69ee06f8bad9b513faa58b`.
- [x] GitHub QA run `50223288389`: success across syntax, Companion tests, Wrangler validation, isolated D1 migrations, local Worker smoke tests, bilingual routes/sitemap and build.
- [x] IndexNow run `50223288314`: success after verifying production pages.
- [x] Cloudflare build `1246b5f4-c58f-4a62-ad51-377fac24ec2d`: success; Worker version `f4db31a4-8e23-47a9-b526-ba04a52e9c10`, deployment `b119a2c7-a8a2-472d-a7d9-3ef883c19c16`, 100% traffic.


## Owner correction — superseded 10,000 USDT relocation target, 2026-12-18

Earlier sections of this plan that describe a public 10,000 USDT relocation goal are historical and superseded. The current public Ways to Help page does not display that target. Do not reintroduce it. The live HTML instead describes immediate practical support and the exploratory US$5,000–10,000 range for investigating either a small buying/reselling business in Havana or a modest home; this is not a verified budget or guaranteed outcome. The old long-term-goal JS/JSON/CSS assets remain dormant legacy code and must not be updated or rendered; clean them up only after a complete reference check and regression QA.
