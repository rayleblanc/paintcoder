# Paintcoder implementation log — 2026-12-14

## Branch and access
- GitHub installation now includes `rayleblanc/paintcoder` with admin/push permissions.
- Created branch `feature/paintcoder-completion` from `main`.
- All edits below are isolated on that branch; `main` and the live site have not been changed by these commits.

## Verified hosting
- Existing public hostname: https://paintcoder.raybg.workers.dev/
- Existing hosting is Cloudflare Workers static assets, not Pages.
- Do not create a paid domain or duplicate Pages project.
- Current deployed asset mode uses `serve_directly: true`; a Worker entry point and reproducible Wrangler config are not yet present in the repository.
- Cloudflare Workers Builds is configured to watch `rayleblanc/paintcoder` on `main`, with preview builds enabled. The config reports `grant_id: null`, and the build history showed only a manual build. Automatic GitHub push/PR builds are not yet proven; verify the Cloudflare GitHub App installation/authorization.

## Cloudflare Worker configuration names
The following names are registered on the existing `paintcoder` Worker. Values for credentials are placeholders and must be replaced by the owner before contact functionality can work:
- `PUBLIC_SITE_URL`
- `CONTACT_SUBJECT`
- `TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- `WEB3FORMS_ACCESS_KEY`

At present all five were registered as `secret_text` bindings, including the values that could eventually be plain text. They are not yet read by deployed code. In a future Worker implementation, move non-sensitive configuration to `plain_text` bindings and retain actual credentials as secrets. Never expose secret values in source control or HTML.

## Analytics and measurement
- Created a Cloudflare Web Analytics site for `paintcoder.raybg.workers.dev`, with auto-install disabled.
- Added its first-party Cloudflare beacon to English homepage, Spanish homepage, wall and transparency pages on this branch.
- The beacon token is public embed configuration, not a secret.
- Windsor.ai Search Console now lists both `https://paintcoder.raybg.workers.dev/` and `sc-domain:bvelt.app`. The Paintcoder property returned zero rows for the last 28 days, so search-performance conclusions are not yet possible.
- Windsor.ai GA4 currently exposes properties named `localflowpro-20e3d`, `Bvelt` and `ekorosales-gardens`; none is Paintcoder. Do not query these unrelated properties as if they represented Paintcoder.
- To analyze Paintcoder search performance, connect a Google Search Console property for `https://paintcoder.raybg.workers.dev/` through Windsor.ai. To use GA4, create a separate Paintcoder property first; Cloudflare Web Analytics is the lighter free baseline.

## Changes made on this branch
1. Replaced old `paintcoder.pages.dev` URLs with the actual `paintcoder.raybg.workers.dev` hostname in canonical metadata, alternate links, sitemap, robots, llms, README, strategy and AGENTS docs.
2. Corrected internet speed wording from KB to kb/s.
3. Removed highly personal family/medical detail from the public story while preserving the actual work and project narrative.
4. Corrected the $500 contribution claim so it no longer claims to fund the entire $600 first milestone.
5. Removed visible placeholder crypto wallet addresses and placeholder QR references from the home pages. Crypto is described as under verification; do not publish addresses until the owner confirms them.
6. Added message categories for questions, practical offers, feedback, critical feedback, press/creator inquiries and other messages. The follow-up Forminit integration now uses Form ID `ujh1gi1e8xa`, the official browser SDK and a private inbox; live delivery is still unverified.
7. Added a static HTML fallback for the initial wall update; JS clears that fallback before rendering the JSON archive to prevent duplicate content.
8. Added Cloudflare Web Analytics beacon to public content pages, not the admin panel.
9. Improved the Android admin form with photo previews, remove/reorder controls, alt text, client-side JPEG resizing/re-encoding, upload retry for transient errors, Havana-local dates, and session-only GitHub token storage.
10. Updated README/AGENTS with the actual Worker hosting and session-token behavior.

## Important QA items still open
- The contact form has been switched to Forminit on branch `fix/forminit-contact`. No live test message has been sent; verify one English and one Spanish submission in the Forminit inbox before claiming delivery works.
- Forminit's browser SDK needs no Worker endpoint, API key or Turnstile integration for this static form. Do not add a proxy unless a concrete requirement appears.
- `PUBLIC_SITE_URL`, `CONTACT_SUBJECT` and `TURNSTILE_SITE_KEY` are currently secret bindings, not plain-text bindings. Convert them when the Worker source/config is implemented.
- The live Worker still serves its current static assets directly. These GitHub branch edits are not live until merged and deployed.
- A reproducible assets-only Wrangler configuration and `.assetsignore` have now been added. The Cloudflare GitHub App authorization and automated preview/production build path still need verification.
- `assets/me.jpg`, `assets/og.png`, and the QR assets are absent. Do not invent a portrait, proof photo, payment QR or social preview image. Owner-supplied photographs are required.
- The public homepage still needs a final conversion-focused redesign once authentic photos and payment/contact details are available.
- Wall and ledger pages should be checked for no-JS content coverage; only the first wall update currently has an HTML fallback.
- Verify the structured FAQ JSON-LD matches visible FAQ copy after edits. Do not assume FAQ markup produces a rich result.
- Run link, HTML, JSON-LD, mobile, image compression, form-delivery, security-header and SEO checks before merge/deploy.
- Keep the admin panel noindex and ensure no credentials are committed.

## Research basis
- Google Search Central's current SEO Starter Guide emphasizes original, helpful, current, readable content, descriptive links and image alt text; there are no ranking shortcuts.
- Google Image SEO guidance recommends discoverable HTML image elements, descriptive alt text and relevant nearby text.
- Give.org's 2026 Donor Trust Report reports a significant trust gap and emphasizes that clear, accurate information and transparency are important to donor confidence. Paintcoder is a personal support campaign, not a registered charity; do not present it as one.
- Cloudflare Web Analytics is described as free and privacy-first/cookieless. It is used here as a lightweight measurement baseline.

## Release gate
Do not merge or claim the project is complete until:
- the public hostname is consistent;
- all payment placeholders are removed or verified;
- the contact flow has been tested end-to-end;
- owner-supplied photos are added and optimized;
- admin photo upload is tested on a real Android device and weak connection;
- all HTML/JS/JSON and structured data validate;
- Worker source/config can reproduce the live asset deployment;
- a controlled deploy and production smoke test pass.


## Forminit contact integration follow-up

- Created the public Forminit form `Paintcoder Contact` (ID `ujh1gi1e8xa`). Current settings: active, public, unrestricted Authorized domains.
- Added the Forminit browser SDK and submission handler to the English and Spanish home pages on branch `fix/forminit-contact`.
- Mapped name, email, topic and message to valid Forminit field names; retained the hidden honeypot as `_gotcha`; removed the old Web3Forms access-key/from-name configuration.
- Preserved the existing visual layout, labels, topic choices, status messages and manual-reply model. Added an in-flight guard and only report success when Forminit returns a submission hash.
- Updated README, AGENTS and contact setup documentation. Photo publishing remains in the existing Android admin workflow (up to four compressed photos per post).
- Forminit inbox currently has zero submissions. No live test was sent. The branch must be previewed and then tested by the owner before production release.
- Cloudflare Web Analytics site for `paintcoder.raybg.workers.dev` exists; the current deployed Worker is active and has a preview version. Cloudflare account build configuration lookup by Worker name returned no build configuration, so automated GitHub-triggered production deploy remains unverified.
- Windsor.ai Search Console lists the Paintcoder Worker hostname but returned zero search-performance rows for the last 28 days. GA4 properties available are `Bvelt`, `localflowpro-20e3d` and `ekorosales-gardens`; none is Paintcoder. Do not mix their data.
- Canva search found no existing Paintcoder designs. Figma account connection is active, but no Paintcoder design file was supplied or located; do not create a new design or change the site's visual system without a concrete design task.

- Preview-build QA found the precise Wrangler error: `npx wrangler preview` requires a top-level `previews` object. Added an empty `previews: {}` block to `wrangler.jsonc` while preserving existing `preview_urls`, static asset directory and production deploy command. Re-run the preview build before considering the change validated.

- Preview build asset-manifest QA exposed an existing static-assets hygiene issue: with `assets.directory: "."`, Wrangler detected files under `.git/` and `.wrangler/` for upload. Extended `.assetsignore` to exclude Git metadata, Wrangler cache, GitHub workflow metadata, dependencies, local environment/secret files and editor metadata. Re-run the preview build and inspect its asset manifest before release.
