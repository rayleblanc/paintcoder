# Paintcoder editorial redesign — 2026-12-14

## Approved direction
AC: combine A (editorial journal) with C (creator notebook).

### Visual system
- Paper background: #F6F3EC
- Main ink: #252522
- Muted text: #77766F
- Editorial terracotta: #B76545
- Creator accent: #315FC5
- Headlines: Georgia / Times New Roman system serif
- Body: system sans-serif
- No web fonts, frameworks, autoplay media or heavy animation.
- Mobile-first layout with large touch targets and a one-column story grid on small screens.

### Information architecture
- Home: editorial hero, latest stories, projects, short introduction, contact.
- Journal archive: /wall.html.
- Article: /posts/:slug and /es/posts/:slug, server-rendered from D1 for search crawlers.
- Preserved support information: /support.html and /es/apoyar.html.
- Existing transparency archive: /log.html.
- Private publishing studio: /admin/.

## Architecture
Cloudflare Workers Static Assets serves the HTML/CSS/JS. A Worker script handles /api/*, /admin/api/*, /media/*, /posts/*, /es/posts/* and /sitemap.xml.

D1 databases:
- Production: paintcoder-content, UUID f65c5f13-5bf7-411f-9521-53489b583d71.
- Preview: paintcoder-content-preview, UUID 7cb82445-9cb8-40e0-989a-b53ff21c08cd.

D1 tables:
- posts: bilingual title, excerpt, body, slug, category, draft/published status and timestamps.
- post_images: image metadata and compressed BLOBs (max 1.8 MB per image).
- comments: pending/approved/hidden states.
- comment_rate_limits: HMAC-derived IP buckets; no raw IP storage.
- site_settings: owner-approved WhatsApp, Telegram and email values.
- admin_login_attempts: login rate limiting.
- pc_setup: one-time setup key, salted password hash and Worker-generated HMAC keys; never expose this table through public APIs.

No R2 is used. D1 Free currently documents 500 MB per database, 5 GB total account storage, 5 million rows read/day, 100,000 rows written/day, and 2 MB maximum BLOB/row size. Workers Free currently documents 100,000 requests/day. Re-check official Cloudflare limits before any scale-related change.

## Admin security
The panel does not call GitHub or store a GitHub token in the browser.
- A one-time setup key gates the first admin registration and is deleted after use.
- The owner creates a password of at least 24 characters; only a salted SHA-256 hash is stored.
- Random session-signing and rate-limit HMAC keys are generated inside the Worker and stored in the private D1 pc_setup table.
- Raw passwords, raw IP addresses and session cookies are never stored in D1.
- Cookie: HttpOnly, Secure, SameSite=Strict, Path=/admin, seven-day expiry.
- Login attempts: 10 per 15 minutes per HMAC-derived IP bucket.
- Comment submissions: 3 per 10 minutes per HMAC-derived IP bucket.
- Admin writes require same-origin requests.
- Public comments are always pending until manually approved.

## Contact
The existing Forminit form and JavaScript SDK remain in place:
- Form ID: ujh1gi1e8xa.
- The form stays private and bilingual.
- WhatsApp, Telegram and public email links are configured from the private panel. No handles or addresses are invented.

## Preserved content
The former homepage remains available at /support.html and /es/apoyar.html. Existing ledger and legacy JSON data are retained. The new homepage does not present fundraising as its main purpose.

## Verification status
- Repository and Cloudflare Worker state inspected.
- Forminit form is active; one prior test submission was visible in the Forminit inbox.
- Two D1 databases created and schema/initial post seeded.
- Implementation branch is isolated from main.
- No production deployment or merge is authorized.
- Preview build succeeded on commit 2c25eda64cc3fd8265f4ca74d6444603ebc7ea27. Stable Preview URL: https://feature-paintcoder-editorial-blog-paintcoder.raybg.workers.dev.
- Browser visual QA, first-run admin setup, photo upload, comment moderation, Forminit end-to-end tests and Android QA remain release gates.
