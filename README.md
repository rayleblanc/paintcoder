# Paintcoder

A personal, bilingual journal about painting, technology, projects, photography and learning in public. The visual direction is an editorial journal blended with a creator's notebook.

Public site: https://paintcoder.raybg.workers.dev

## Stack
- Cloudflare Workers Static Assets for the lightweight public website.
- Cloudflare Worker API for posts, comments, image delivery and admin actions.
- Cloudflare D1 (free tier) for content, compressed photo BLOBs, comments and public contact settings.
- Plain HTML, CSS and vanilla JavaScript. No framework or external web fonts.
- Forminit for the existing private contact form (ID: ujh1gi1e8xa).

## Publish from Android
Open https://paintcoder.raybg.workers.dev/admin/:
1. On first use, enter the one-time setup key supplied privately and create a password of at least 24 characters. Save it in a password manager. Later visits use that password to sign in.
2. Write the English and Spanish versions of a story.
3. Select up to four photos. The browser resizes and re-encodes them before upload.
4. Choose Publish now or Save as draft.
5. Review comments and approve only the ones you want public.
6. Add WhatsApp, Telegram and email links in Contact links. Empty links stay hidden.

No GitHub token or manual repository edit is required for normal publishing.

## Data and privacy
- Production D1: paintcoder-content.
- Preview D1: paintcoder-content-preview.
- Photos are stored in D1, not R2. Each compressed image must remain below 1.8 MB.
- Public comments are moderated. Visitor emails are not collected in the comment form.
- Admin sessions use signed HttpOnly cookies. The one-time setup key is deleted after setup; only a salted password hash and server-side HMAC keys remain in the private D1 pc_setup table. No credentials are committed to GitHub.
- Forminit messages remain private and are not copied into public posts.

## Preserved pages
- /support.html and /es/apoyar.html retain the previous support/campaign information.
- /log.html retains the transparency ledger.
- /wall.html is now the journal archive.

## Development and deployment
See AGENTS.md and docs/PAINTCODER_BLOG_REDESIGN.md.
Do not deploy a feature branch to production. Use the dedicated Cloudflare preview workflow and verify the preview before any merge or production release.
