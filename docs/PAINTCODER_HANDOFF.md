# Paintcoder — current handoff

Read [AGENTS.md](../AGENTS.md) first. It is the binding mission, audience, ethical and operating contract. This file is a short continuation note, not a second strategy.

## Current mission

Paintcoder is a personal story and a voluntary invitation to help Rainer live better. It is not a Bvelt sales page, startup pitch, software-services funnel or campaign built on pity. The story must show effort and agency without promising a successful business, income, housing or a particular result. The visitor may help, ask a question, share the page or leave without pressure.

## Owner-confirmed facts that must remain accurate

- Rainer is 36, lives in Nueva Gerona, Isla de la Juventud, Cuba, paints houses and teaches himself software development, mainly from an Android phone. He currently owns no laptop or desktop computer.
- In Cuba, salaries are received in CUP while many digital services and devices are priced in foreign currency. His personal family example is that his mother's monthly salary works out to approximately US$6 at the exchange rate he referenced. This is not a national average. US$25 would represent more than four months of that entire salary before any living expenses. Do not imply that saving is a simple or painless choice.
- The gap does not end when someone saves money: international cards, supported payment methods, platform eligibility, billing, withdrawals and delivery can still be inaccessible or unreliable. A VPN does not change provider eligibility or make an unsafe payment arrangement compliant.
- During the pandemic, Rainer used his savings with a friend's Walmart debit card from the United States; he loaded the savings onto the card and gave the equivalent cash in Cuba to the friend's father. With a VPN he created a Shopify store, installed plugins and topped up his phone for internet. After the signal and VPN connection failed, Shopify blocked the account as he experienced it; he lost money spent on subscriptions and domain names. Do not add unconfirmed causes or portray this as a recommended workaround.
- Isla de la Juventud adds transport and last-mile delivery steps, costs and uncertainty; do not claim travel or delivery is impossible.
- Bvelt has no paying customers. Its initial domain/Stripe setup depended on help from a cousin; the Stripe account is not Rainer's and he cannot access its dashboard or independently verify its payment records. Do not present Bvelt as a proven business or a guaranteed route out.
- The central request: a chance to build a more independent life through his own work, with some stability and alternatives if an attempt does not work out. He is not asking someone to build his software or guarantee success.

## Story implementation in this pass

The sixth story chapter on both / and /es/ now explains the CUP/international-cost gap, the personal salary example, why savings alone do not solve card/platform access, the pandemic Shopify experience and the owner's actual request. The existing chapter structure and approved Leonardo illustration are preserved. No photos, equipment illustrations, needs, payment routes or site layout were removed or replaced.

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

## Next action and verification

1. Complete the authorized review from the perspective of a financially stable, high-income software developer at Google. Treat it as a heuristic comprehension/trust review, not real-user research or evidence of willingness to donate.
2. Fix only concrete, material comprehension or trust issues found in that review. Do not redesign the site or reopen completed work without evidence.
3. Run the repository QA workflow and inspect the actual job steps/results. A green deploy wrapper is not proof that Cloudflare deployed the change.
4. Verify Cloudflare's active Worker version/traffic and fetch the live English and Spanish chapter text before calling the release complete.
5. Keep the physical Android acceptance outstanding until the owner checks it on the actual device.

## Repository and production

- Repository: rayleblanc/paintcoder, default branch main.
- Public site: https://paintcoder.raybg.workers.dev/ and https://paintcoder.raybg.workers.dev/es/.
- Work directly on main as the owner explicitly requested; do not introduce token/secret setup or a new PR workflow for this content-only pass. Verify the real production deployment independently.
