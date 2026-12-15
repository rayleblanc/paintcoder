# Paintcoder redesign — support-first direction

## Correct product purpose
Paintcoder is a personal support page with a visual diary. It exists to explain Rainer's real circumstances in Nueva Gerona, Cuba; make specific practical needs visible; invite direct contact; and document genuine updates and use of support. It is not a painting or programming course, a vibecoding portfolio, or a service storefront.

## Approved visual direction
**Current direction: modern visual story + documentary diary.** The site should feel contemporary, bright, warm and trustworthy — not like a funeral page, old blog or dark dashboard. Use concise chapters, strong typography, clean white cards, coral action accents and teal/blue trust accents.

- Warm, human, documentary visual language; restrained terracotta accent and neutral paper background.
- First screen states who is asking, where he lives, the practical constraints, and how to help.
- Concrete needs are visible before the archive: a complete laptop or desktop computer (none currently owned), compatible portable power station, solar charging, internet/mobile data, electric bicycle, phone/headphones, food, clothes, shoes and flexible financial support. Compatible RAM, SSD/HDD, monitor and peripherals may help after the exact computer setup is checked.
- A suitable laptop or desktop is the primary missing work tool. Backup power (EcoFlow or alternative) and solar charging are complementary because grid electricity is available only a few hours per day. Do not claim any computer or power station is already owned.
- Carry forward the previous public page's $2,000 first-stage target as a qualified initial goal, not a supplier quote or verified full budget. No fabricated raised amount, progress bar, donor count, testimonial or success claim.
- Mobile uses a consistent single-column layout for need cards and photo stories; consistent photo ratios and spacing prevent a lopsided page with only one or two posts.
- English primary, Spanish equivalent.

## Personal story and accuracy
Rainer paints houses to earn a living and self-teaches software development, currently using an Android phone. His stated current constraints are approximately three hours of electricity on a typical day and internet around 200 kb/s. These are approximate owner-stated conditions. Equipment may improve his ability to work but does not guarantee income or success. Daily needs such as food, clothes and shoes are part of the request, not decorative extras.

## Photo storytelling
Only use owner-supplied photographs. Write factual alt text and captions; narrative context must come from the owner. Do not infer date, location, task, identity or outcome from pixels alone. If context is missing, say so and ask. See `docs/EDITORIAL_MISSION.md` and `docs/PHOTO_STORY_NOTES.md`.

## Architecture
Cloudflare Workers Static Assets serves HTML/CSS/JS. Worker API handles public posts, moderated comments, admin APIs, photo delivery and sitemap. D1 stores posts and compressed photos; no R2.

D1:
- Production: `paintcoder-content` (`f65c5f13-5bf7-411f-9521-53489b583d71`).
- Preview: `paintcoder-content-preview` (`7cb82445-9cb8-40e0-989a-b53ff21c08cd`).

The Preview database currently contains two owner-uploaded photos attached to posts `bvelt` and `work`; Production database currently has only the initial seed post and no photo records. Do not copy Preview photos/content to Production without the owner's explicit approval and release plan.

## Contact and publishing
- Preserve Forminit form ID `ujh1gi1e8xa`, official SDK and `js/contact.js`.
- Owner can publish bilingual posts and up to four compressed photos from `/admin/` on Android.
- Public comments are moderated.
- WhatsApp, Telegram and email links appear only when configured by the owner.

## Verification and deployment
- Preview uses its separate D1 database.
- Do not merge or deploy production without explicit owner approval.
- A successful build does not establish Android visual QA, image upload QA, comment moderation or Forminit end-to-end delivery.
- Verify responsive layout, image descriptions, photo upload, post lifecycle, comments, contact settings and both language contact forms before release.


## Current visual implementation requirements — 2026-12-15

- Use the owner's genuine photographs alongside the story chapters, with short captions and lazy loading. Use conceptual AI imagery only when it can be clearly labelled illustrative; never portray a synthetic image as a real event or a computer he owns.
- Replace long prose walls with readable chapter cards and responsive layouts. At phone/desktop-mode widths, headings and paragraphs must stack instead of leaving half the screen blank.
- The holiday note is a temporary campaign card; its height must follow its content and its copy/actions must wrap rather than clip.
- The theme is light, high-contrast and contemporary, with warm white, coral action, teal/blue trust and restrained amber. No dark-only presentation or funeral-like palette.
