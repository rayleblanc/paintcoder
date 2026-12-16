# Paintcoder — current handoff

Read [`AGENTS.md`](../AGENTS.md) first. It is the binding mission, audience, ethical and operating contract. This file is a short continuation note, not a second strategy.

## Release status

PR #88 is merged into main; PR #89 was closed after its two intended changes were applied directly to main. Main commit `461dff4becd915d32d4dd9fcb1016924548be2bd` passed QA run `49688229493` with 74 deterministic tests, D1 migrations, local Worker/Companion smoke test and Wrangler build/dry-run. Note: the GitHub Actions Deploy Paintcoder wrapper's deploy step is skipped when its credentials are unavailable, even if the wrapper job is green. Cloudflare's live deployment API independently confirms Worker paintcoder deployment `247e6f21-f88a-46e6-939d-2ac5698048d5`, version `b8696473-f756-470f-bc5b-b1c807e2b174` (#265) at 100% traffic. Production checks confirm EN/ES homepage and help content, `/updates` → `/wall`, `/log` and `/es/transparencia` truthful empty states, and `/data/ledger.json` with no fabricated records. The bounded mobile check found no confirmed defect; exact 390px emulation was unavailable, while responsive CSS/tests confirm wrapping navigation and wallet-address wrapping. W0–W6 are closed. The next persona exercise is deferred until the owner asks; distribution is separate and opt-in.

## Active implementation status

The implementation pass is committed to main; PR #88 is merged and the stale PR #89 was closed after its intended content was applied directly to main. The bilingual home/help copy reflects the personal, voluntary, non-commercial mission; removes the unsupported US$2,000 active target; presents the mobile without headphones; combines the power station and compatible solar panels into one system; describes mobility as a motorina; preserves real-photo paths and approved Leonardo website art; and makes the approximately US$5,000 stall idea exploratory rather than an active fundraising ask. The ledger pages have explicit English/Spanish empty states in main and in production. QA passed with 74 tests on the implementation commit; the latest documentation-only main commit also passed QA run 49689180520. Cloudflare confirms the live Worker deployment and the live ledger routes have been checked. Do not begin another audit. W0–W6 are closed. The next persona exercise is deferred until the owner explicitly chooses the next persona; distribution is a separate opt-in stage. See PAINTCODER_EXPERIENCE_PLAN.md.

## Mission in one paragraph

Paintcoder tells Rainer's real story and invites people who are willing and able to help him live better. It is not selling Bvelt, software services or an imagined startup success. Rainer is working, learning and building, but cannot promise that Bvelt or any future project will succeed. He wants a more stable, dignified life and is exploring several realistic routes. The page must be honest without pity, exaggeration or claims of extreme poverty. Help is voluntary; nobody is pressured.

## The story must retain these facts

- Rainer lives in Nueva Gerona, Isla de la Juventud, Cuba.
- He paints houses and teaches himself software development, mainly from an Android phone. He currently owns no laptop or desktop computer.
- Bvelt is a separate product he built and launched; it currently has no paying customers. It can be mentioned as evidence of effort and learning, never as a sales pitch or proof of commercial success.
- Possible routes to a better life include continued software work, a modest independent home and family in the future, everyday needs including electricity, food, clothing and connectivity, a motorina/electric motorcycle for local deliveries, and exploring a roughly US$5,000 wholesale-purchases/small-stall idea between Havana and Nueva Gerona. These are possibilities with different levels of readiness, not guaranteed outcomes or simultaneous fundraising targets.
- Do not say “extreme poverty,” “next Elon Musk,” “next Facebook,” or imply a guaranteed business result.
- Preserve all owner-approved real photographs and the approved Leonardo website illustrations (workstation/laptop, power station and solar panels). Organize real photos as identity, everyday life, work/effort and progress. Present the power station and solar panels as one integrated energy system. The tablet/graphic-designer objection applied to social posts/Pins, not website illustrations.

## Emotional and motivational principles

Use truthful, specific storytelling that lets the visitor understand the person and choose freely. It is acceptable to appeal to empathy, kindness, purpose, values, pride, agency, reciprocity, belonging and the satisfaction of making a tangible difference. Supporters may have mixed motives; no need to judge them. Make helping feel positive, not obligatory. No guilt, pity theatre, shame, fake urgency, fabricated social proof, false promises, emotional blackmail or targeting of individual vulnerabilities.

## Audience and outreach

Seek relevant people and communities who may resonate with the story and may be willing and able to help. Contexts include direct individual support, Cuba/international solidarity, self-taught technology and work stories, practical support networks, and professionals who may offer contacts or opportunities. English is primary for international discovery; Spanish must be equivalent. Do not assume wealth or willingness from nationality, age, group membership or profession. Respect group rules; no scraping private contacts, mass DMs, spam or unsolicited pitches.

## Canonical documents

- [`AGENTS.md`](../AGENTS.md): binding mission, guardrails, active work and release rules.
- [`docs/PAINTCODER_EXPERIENCE_PLAN.md`](PAINTCODER_EXPERIENCE_PLAN.md): experience, audience discovery and ethical motivation.
- [`docs/PAINTCODER_COMPANION_SPEC.md`](PAINTCODER_COMPANION_SPEC.md): Companion behavior and implementation phases.
- [`README.md`](../README.md): technical project overview.

## Latest verified website release

PR #86 merged to main as `2fbf4a7d40ac68dcbf343d59886ba11518bc9b8a`. It bundles the approved stylesheet locally, preserves responsive rules and approved Leonardo website illustrations, and fixes mobile-navigation QA. GitHub QA run `49679484846` passed. Cloudflare build `4cf2547c-815f-4dc5-87a0-9b6f971d7a97` succeeded; Worker `paintcoder` version `130f9269-874b-4c48-a0c8-0108f917265a` was verified at 100% traffic. Live pages: https://paintcoder.raybg.workers.dev/ and https://paintcoder.raybg.workers.dev/es/.

## Remaining work — current, not historical

1. Verify the exact images/frames on the affected social posts and Pins. Do not change anything until the wrong image and approved replacement are visually identified. Keep the approved website illustrations.
2. Physical Android acceptance of EN/ES pages, navigation, contrast, forms, keyboard/focus and slow connection.
3. Run distinct, safe synthetic-user tests (TinyFish; Phanera free tests if still available) to check if visitors understand the actual personal-support purpose. Do not optimize toward Bvelt sales. Do not submit forms or trigger external side effects. Treat synthetic findings as hypotheses.
4. Verify a safe, no-cost production Companion inference and complete C4 acceptance. C0–C3 and the C6–C10 first slice are implemented; do not rebuild them. An independent visitor form submission is still unverified.
5. Find relevant, rule-compliant communities and channels for the personal story and practical support; measure meaningful conversations, opportunities and confirmed support rather than likes alone.
6. Develop separate, verified estimates and readiness checks for electricity, motorina/delivery, the US$5,000 wholesale/stall idea and the long-term home goal. Do not invent supplier quotes, profit or logistics.
7. Review the owner-approved Canva video only when the rendered asset is viewable and a usable public export URL is available. It is not yet verified as published. Do not generate a replacement or spend credits without approval.
8. Recheck indexing, privacy-safe measurement and channel connection only where useful. Threads/LinkedIn were unconnected in the last inventory.

Do not repeat completed PRs, redesigns or Companion implementation. Reopen a closed item only for a reproducible defect, new evidence, changed facts or explicit owner request.
