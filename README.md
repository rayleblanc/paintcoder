# Paintcoder

Paintcoder is a **personal support page and visual diary**, not a course business, painting-services storefront, or vibecoding portfolio. Its purpose is to explain Rainer's real situation in Nueva Gerona, Isla de la Juventud, Cuba; make practical needs visible; invite direct conversation; and document genuine progress and the use of support.

The editorial approach is **A + B: visual diary + documentary editorial**. Photographs and first-person stories should make the person and circumstances understandable. The site must be emotionally clear without inventing hardship, overstating outcomes, or using manipulative claims.

Public site: https://paintcoder.raybg.workers.dev

## What the site must communicate
- Rainer paints houses to earn a living and is self-teaching software development using an Android phone.
- Current owner-stated constraints: around three hours of electricity on a typical day and internet around 200 kb/s. Treat these as approximate, changeable conditions.
- Support is intended to improve the chance of stable work and everyday life, not to sell lessons or promise investment returns.
- Needs: laptop; EcoFlow-type portable power station; compatible solar panel; internet/mobile data; electric bicycle for local errands/deliveries/work; dependable phone and headphones; food, clothing, shoes and other essentials; flexible financial help.
- Laptop and portable power are the primary work-enabling needs. Confirm specifications, shipping feasibility and costs directly before anyone buys or ships equipment.
- Publish real updates and maintain a transparency record. Never invent donations, expenses, totals, receipts, photos or outcomes. Do not display a fundraising total unless supported by a current record.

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

## Data and privacy
- Production D1: `paintcoder-content`; Preview D1: `paintcoder-content-preview`.
- Photos are stored in D1, not R2. Each compressed image must stay below 1.8 MB.
- Public comments are moderated; visitor emails are not collected in comments.
- Admin sessions use signed HttpOnly cookies. Setup key is deleted after setup; only salted password hash and server-side HMAC keys remain in private D1.
- Forminit messages remain private and are not copied into public posts.

## Pages
- `/` and `/es/`: support-first bilingual homepage and personal story.
- `/wall.html`: visual updates archive.
- `/log.html`: transparency record.
- `/admin/`: private publishing and moderation.
- `/support.html` and `/es/apoyar.html`: retained legacy pages; their amounts/payment wording are not canonical without owner review.

## Development and release safety
Read `AGENTS.md`, `docs/EDITORIAL_MISSION.md`, `docs/PHOTO_STORY_NOTES.md`, and `docs/PAINTCODER_BLOG_REDESIGN.md` before changes. Never deploy a feature branch to production. Use the dedicated Cloudflare Preview environment and its separate D1 database. Verify Android layout, photo upload, comments, contact settings and Forminit delivery before release. No merge or production deployment without the owner's explicit approval.
## Current handoff status — 2026-12-14
- Active correction branch: `fix/paintcoder-support-first`.
- Draft PR #4: https://github.com/rayleblanc/paintcoder/pull/4 (targets `fix/forminit-contact`).
- PR #2 (`fix/forminit-contact` into `main`) is still open and remains a prerequisite. PR #3 was merged into `fix/forminit-contact`, not into `main`.
- Stable Preview URL: https://fix-paintcoder-support-first-paintcoder.raybg.workers.dev (uses the separate Preview D1 database).
- Latest application-code commit `8d5f3c4e3fcce62e1853dd8955ee1cfeaaa552ef` completed a successful `npx wrangler preview` build. The later commit `3dcda23cde05ad46dbc9bf4d7a1fd3ea767148ee` only updated photo privacy documentation; no app code changed after the successful build.
- Preview D1 contains three published stories and two uploaded photos with bilingual alt text/captions and story copy. Production D1 currently contains only the initial seed story and no photo records. Do not copy Preview content/photos to Production without explicit approval.
- Production remains on known-good Worker version `bcd3c789-a001-445a-8f5c-462bc70f541d` at 100% traffic. No production deployment or merge was performed for this correction.
- Human Android visual QA, first-run admin/API smoke tests, comment moderation, contact-link tests and Forminit EN/ES delivery tests remain pending.
