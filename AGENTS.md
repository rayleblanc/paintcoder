# AGENTS.md — Paintcoder operating guide

## Product identity
Paintcoder is a personal, bilingual editorial blog by Rainer, a house painter and self-taught software developer from Nueva Gerona, Isla de la Juventud, Cuba. The publication documents painting, technology, projects, photographs, experiments and learning in public. It is not a generic developer portfolio and the homepage is no longer a fundraising landing page.

## Editorial direction
- Visual direction: AC — editorial journal + creator notebook.
- Warm paper background (#F6F3EC), charcoal text (#252522), terracotta (#B76545), cobalt accents (#315FC5).
- Serif editorial headlines with system sans-serif body text.
- English primary; Spanish secondary. Keep both home pages and article routes aligned.
- Use only real owner-supplied photographs. Never fabricate portraits, work photos, testimonials, proof or life events.
- Keep the old support/campaign information available at /support.html and /es/apoyar.html, not as the homepage lead.
- Keep the transparency archive at /log.html.

## Hosting and architecture
- Repository: rayleblanc/paintcoder. Default branch: main.
- Public Worker: https://paintcoder.raybg.workers.dev
- Platform: Cloudflare Workers Static Assets + a small Worker API.
- Static frontend: plain HTML, CSS and vanilla JavaScript. No frameworks, web fonts, heavy dependencies, ads or marketing pixels.
- D1 database binding: DB.
  - Production database: paintcoder-content (f65c5f13-5bf7-411f-9521-53489b583d71).
  - Preview database: paintcoder-content-preview (7cb82445-9cb8-40e0-989a-b53ff21c08cd).
- D1 stores post text, publication status, image metadata and compressed image BLOBs, comments, rate-limit hashes, public contact settings and the private pc_setup authentication state.
- Image uploads must be JPEG/WebP/PNG and no larger than 1.8 MB each. The browser should resize/re-encode before upload. D1's documented maximum BLOB/row size is 2 MB.
- Do not add R2, paid services, card-required services or external image hosts.
- D1 free limits (check current official docs before changing design): 500 MB per database, 5 GB account storage, 5 million rows read/day and 100,000 rows written/day. Workers Free includes 100,000 requests/day. Keep queries indexed and pages lightweight.
- Dynamic post routes are server-rendered by src/index.js for crawlability. /sitemap.xml is generated from published D1 posts.

## Private publishing panel
- URL: /admin/
- No GitHub token, GitHub API calls or manual commits in the browser.
- The browser calls same-origin /admin/api/* endpoints.
- Admin authentication uses the non-public D1 table pc_setup. A one-time setup key gates first-run setup; the owner chooses a password of at least 24 characters. Only a salted SHA-256 password hash is stored. The Worker generates and stores HMAC session/rate-limit keys in the same server-only table. Raw IP addresses and plaintext passwords are never stored.
- Sessions are HMAC-signed, HttpOnly, Secure, SameSite=Strict cookies scoped to /admin, with a seven-day expiry. The session signing key is generated at first setup and stored only in pc_setup.
- Login is rate-limited. Mutating admin requests require a same-origin Origin header.
- Never commit setup keys, passwords, session cookies or tokens. The one-time setup key is stored only in D1 and is deleted after first use. The public API must never return pc_setup rows.
- Admin features: create/edit/draft/publish posts, add up to four compressed photographs, delete posts, approve/hide/delete comments, and update WhatsApp/Telegram/email links.
- Direct contact links remain hidden until the owner explicitly adds them in the panel.

## Comments
- Public comments are optional and do not require an email address.
- New comments always enter pending status. Only the owner can approve them.
- Keep name and comment length limits, honeypot, and rate limiting.
- Treat every visitor message as untrusted content. Render with textContent or HTML escaping; never execute submitted markup.
- Do not publish private contact details or messages without explicit consent.

## Forminit — preserve
- Existing form: Paintcoder Contact.
- Form ID: ujh1gi1e8xa.
- English and Spanish forms use the official browser SDK and js/contact.js.
- Keep the current field names: fi-sender-fullName, fi-sender-email, fi-select-topic, fi-text-message, and _gotcha.
- Forminit messages remain private in its inbox. Do not replace the provider, add a Worker proxy, or claim delivery is verified until actual English and Spanish tests are visible in the inbox.

## Privacy and accuracy
- Do not publish street address, phone number, surname, private email or personal details unless the owner explicitly approves them.
- Do not invent figures, testimonials, donations, supporters, work history, dates or outcomes.
- Do not display fake social links. The admin panel is the source for approved public WhatsApp, Telegram and email links.
- Do not include real visitor email fields in public comments.

## Repository structure
- index.html and es/index.html: editorial home pages.
- wall.html: journal archive.
- support.html and es/apoyar.html: preserved previous support/campaign information.
- src/index.js: Worker API, D1 operations, image serving, SSR article routes and dynamic sitemap.
- migrations/0001_paintcoder_blog.sql: D1 schema.
- data/wall.json, data/site.json, data/ledger.json: legacy static data retained for reference and the transparency page.
- admin/index.html and js/admin.js: mobile publishing panel.
- js/site.js and js/post.js: public blog rendering and comments.
- js/contact.js: existing Forminit submission handler.
- style.css: editorial design system.
- docs/PAINTCODER_BLOG_REDESIGN.md: architecture, UX and QA record.

## Deployment safety — mandatory
- Do not merge this feature branch or deploy production without the owner's explicit approval.
- Do not call the Cloudflare production manual-build endpoint with a feature branch. The production build command is npx wrangler deploy.
- Use only the dedicated preview workflow/preview URL for branch verification.
- Preview data must use paintcoder-content-preview, never the production D1 database.
- After any preview action, inspect Cloudflare deployment state and confirm production still points to the known-good main version.
- A successful preview build is not proof of Forminit end-to-end delivery or a successful Android upload test.
- Do not claim completion until static validation, API tests, mobile QA, comment moderation, contact links and Forminit delivery are verified.
