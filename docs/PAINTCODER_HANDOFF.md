# Paintcoder — current handoff

Read [AGENTS.md](../AGENTS.md) first. It is the binding mission, audience, ethical and operating contract. This file is a short continuation note, not a second strategy.

## Current mission

Paintcoder is a personal story and a voluntary invitation to help Rainer live better. It is not a Bvelt sales page, startup pitch, software-services funnel or campaign built on pity. The story must show effort and agency without promising a successful business, income, housing or a particular result. The visitor may help, ask a question, share the page or leave without pressure.

## Owner-confirmed facts that must remain accurate

- Rainer is 36, lives in Nueva Gerona, Isla de la Juventud, Cuba, paints houses and teaches himself software development, mainly from an Android phone. He currently owns no laptop or desktop computer.
- In Cuba, salaries are received in CUP while many digital services and devices are priced in foreign currency. His personal family example is that his mother's monthly salary works out to approximately US$6 at the exchange rate he referenced. This is not a national average. US$25 would represent more than four months of that entire salary before any living expenses. Do not imply that saving is a simple or painless choice.
- The gap does not end when someone saves money: international cards, supported payment methods, platform eligibility, billing, withdrawals and delivery can still be inaccessible or unreliable. A VPN does not change provider eligibility or make an unsafe payment arrangement compliant.
- During the pandemic, Rainer used his savings with a friend's Walmart debit card from the United States; he loaded the savings onto the card and gave the equivalent cash in Cuba to the friend's father. With a VPN he created a Shopify store, installed plugins and topped up his phone for internet. After the signal and VPN connection failed, Shopify blocked the account; he lost money spent on subscriptions and domain names. Do not add unconfirmed causes or portray this as a recommended workaround.
- Isla de la Juventud adds transport and last-mile delivery steps, costs and uncertainty; do not claim travel or delivery is impossible.
- Bvelt has no paying customers. Its initial domain/Stripe setup depended on help from a cousin; the Stripe account is not Rainer's and he cannot access its dashboard or independently verify its payment records. Do not present Bvelt as a proven business or a guaranteed route out.
- The central request: a chance to build a more independent life through his own work, with some stability and alternatives if an attempt does not work out. He is not asking someone to build his software or guarantee success.

## Story implementation in this pass

The sixth story chapter on both / and /es/ now explains the CUP/international-cost gap, the personal salary example, why savings alone do not solve card/platform access, the pandemic Shopify experience and the owner's actual request. A short preview under the story introduction surfaces the access barrier before the visitor opens the sixth chapter. English and Spanish hero metadata no longer foregrounds the exploratory small-business idea. The existing chapter structure and approved Leonardo illustration are preserved. No photos, equipment illustrations, needs, payment routes or site layout were removed or replaced.

## Requested perspective review — completed

**Lens:** a financially stable, high-income software developer at Google, with savings and reliable access to international banking and digital services. This is a heuristic design review, not real-user research or a donor prediction.

- The visitor understands that this is a personal story about work, unequal digital/economic access and a voluntary request for a chance to build a more independent life—not a Bvelt pitch.
- Trust is supported by authentic work photos, the specific Shopify account, the salary comparison clearly labeled as one family example, the explicit absence of Bvelt paying customers, no invented financial totals, and honest empty transparency states.
- The access barrier was initially too deep in a collapsed chapter. The bilingual preview and link were added to make the context easier to discover.
- The visitor has clear routes to ask a question, offer an item or expertise, share the page, or ask about a verified payment route. The instruction to contact Rainer before buying or shipping is appropriate while logistics remain uncertain.
- The lack of a single funding total and private confirmation for some payment routes are intentional honesty trade-offs, not reasons to invent a budget or claim an unverified route.
- No broad redesign is recommended. Do not run another persona simulation unless the owner asks.

## QA and production status

- Latest content commit: 19a05aa58ca190f829b8c04466d9cd03a9f79504.
- Paintcoder QA run 49692604344 passed all steps: Worker/browser syntax, deterministic tests, Wrangler configuration, full D1 migrations, local Worker/Companion smoke test and build/dry-run.
- Deploy wrapper run 49692678799 completed but skipped the actual Cloudflare deployment because GitHub Actions does not have the Cloudflare deployment credentials configured. A green wrapper is not proof of deployment.
- Latest observed Cloudflare production deployment is 215a9458-e36a-46bf-b17f-1f6b7adc5772, Worker version 339ccbd7-0a6e-45c2-9007-d51dae251870 at 100% traffic, created at 2026-12-16 01:28:12 UTC. It predates the current content/documentation commits on main. The new story and the secondary long-term-goal section are committed, but **not yet verified live**.
- Do not attempt a partial static-assets manifest or a deployment that could replace existing photos, illustrations, routes or assets. Use a supported full-assets deployment path.
- Physical Android acceptance remains for the owner; remote checks cannot claim it.

## Protected work and boundaries

- Preserve all owner-supplied real photographs and approved Leonardo website illustrations (workstation/laptop, power station, solar panels and other approved concepts). The tablet/graphic-designer correction applied to social posts and Pins, not the website illustrations.
- Keep the power station and compatible solar panels as one integrated energy system; retain the motorina option; do not add headphones to the mobile need.
- Do not describe the owner as living in extreme poverty, use guilt or false urgency, invent contributions/receipts/testimonials, or imply Paintcoder is a registered charity or that support is tax-deductible.
- Do not target people based on presumed wealth or vulnerabilities. The high-income Google developer is a requested design-review lens only, not an outreach target or a claim about actual visitors.
- No unsolicited outreach, purchases, paid tools, paid advertising, borrowed identities or platform-rule circumvention.

## Canonical documents

- [AGENTS.md](../AGENTS.md): binding mission and operating rules.
- [docs/PAINTCODER_EXPERIENCE_PLAN.md](PAINTCODER_EXPERIENCE_PLAN.md): experience, audience, motivation and implementation plan.
- [docs/PAINTCODER_COMPANION_SPEC.md](PAINTCODER_COMPANION_SPEC.md): Companion behavior and implementation.

## Next actions

1. Obtain a supported full-static-assets deployment path without exposing or adding GitHub secrets and without risking the existing assets/bindings.
2. Verify Cloudflare's active Worker version/traffic and fetch the live English and Spanish story text before describing this content as published.
3. Keep the physical Android acceptance outstanding until the owner checks it on the actual device.

## Newly authorized direction — immediate support plus a discreet long-term goal

The owner clarified that small contributions must remain meaningful in their own right: a modest USDT contribution may help with food or another immediate need today. Recurring support may also give him breathing room to keep developing software or pursuing another workable path, without assuming Bvelt will succeed. Do not make help conditional on buying equipment, reaching a large target or funding a future plan. Keep the existing homepage and wallet options as the main entry points.

A secondary, collapsed section on the English and Spanish Ways to Help pages may present an aspirational **10,000 USDT** goal to explore leaving Cuba and establishing himself somewhere with reliable electricity, internet and normal access to international payment services. It is not a verified migration budget or a guarantee of legal eligibility, visa, employment or successful relocation. Research destination, lawful route, documents, travel, initial housing and living costs before making concrete claims. The goal must not become the homepage headline or central identity.

The existing USDT wallet is shared by general support and long-term-designated contributions. A transfer counts toward the long-term goal only after the contributor privately supplies its transaction hash and explicitly designates it for that goal. Unspecified transfers remain general support. Use USDT on BNB Smart Chain (BEP-20) only for the goal. Do not publish a zero, percentage or progress bar until the wallet history is reconciled and a verified baseline exists. Publish only confirmed, explicitly designated aggregate contributions; protect supporter privacy. Never imply separate custody while the same address is used.

## Current implementation batch

The bilingual Ways to Help pages now explain that small contributions can help with food or other immediate needs and include a discreet expandable section for the 10,000 USDT long-term possibility. The section explains the uncertainty of relocation, the USDT BEP-20 requirement, transaction-hash attribution and the rule against publishing an unverified starting balance. Existing BTC/USDT wallet addresses, approved photos, Leonardo website illustrations, homepages, needs catalogue, payment alternatives and transparency ledger are to remain intact.

Remaining before release: reconcile the wallet history with the owner before showing any progress figure; run repository QA and review the full diff; deploy the complete Static Assets bundle through an authorized Cloudflare path; verify the live EN/ES pages and active Worker version; physical Android acceptance remains with the owner. A green GitHub workflow wrapper alone is not deployment proof.


The long-term goal's public progress is now driven by `data/long-term-goal.json` and rendered by `js/long-term-goal.js` on both help pages. Its initial `verifiedTotal` is null, so no false zero or percentage is shown. After the existing wallet history is reconciled, future updates require a confirmed BNB Smart Chain transaction plus the contributor's explicit private designation; update the aggregate and verification date only after checking the transfer.


## Release status — 2026-12-16

- Current main commit: `b539c2e70978d04a0442384d48ee6a6b7bb365da` (includes the bilingual long-term-goal copy, voluntary recurring-support explanation, verified-progress renderer/data source and responsive styling).
- QA run `49698511386`: passed, including Worker/browser syntax, Companion deterministic tests, Wrangler validation, isolated D1 migrations, local Worker smoke tests and Worker + Static Assets build.
- Automatic deploy runs `49698549740`, `49698558966` and `49698563378`: workflow completed successfully, but the actual deploy step was skipped because the repository's `CLOUDFLARE_API_TOKEN` secret and `CLOUDFLARE_ACCOUNT_ID` variable are not configured. Therefore this commit is in `main`, QA-passed, but not confirmed in production.
- Owner preference: do not ask for or introduce GitHub secrets/tokens. Do not attempt a partial Worker upload or replace the Static Assets manifest. The connected Cloudflare API session can inspect the deployed Worker, but a safe no-secret full-assets deployment path has not been established in this session. Keep the release marked ready/blocked rather than claiming deployment.
- The latest known active Cloudflare deployment predates these content commits. Verify the full Worker + Static Assets deployment and fetch both public language routes before marking this batch released.
- The long-term goal remains secondary and collapsed. `data/long-term-goal.json` starts with `verifiedTotal: null`; no amount or progress bar is shown until the wallet history is reconciled and explicit transaction-hash designations are verified.
