# Paintcoder

A house painter in Cuba teaching himself to code with AI, from a phone, on 3 hours of power a day. Static site: no build, no backend, tiny pages. English first, Spanish second.

Current public URL: https://paintcoder.raybg.workers.dev

## Strategy in one minute
- **Most wanted: a laptop and a portable power station (EcoFlow type).** Shipped items first, money second.
- **Primary audience: ordinary U.S. citizens**, with a long shot at a retiree, a wealthy person or a creator who amplifies the story. The Cuban diaspora is secondary (best at logistics). This is an assumption to test: what really moves donations is reach, not nationality.
- **Payment status:** crypto addresses are withheld while being verified. Ask privately about other arrangements; Zelle details, if available, are shared through a U.S. contact.
- **Shipping:** Rainer explains it personally to each sender; no address is published.
- **Contact:** bilingual Forminit form (Form ID `ujh1gi1e8xa`). Code is connected; inbox delivery still needs one English and one Spanish live test. **Proof:** the wall (photos) and the public ledger.
- Details and ready-to-post drafts: [`docs/STRATEGY.md`](docs/STRATEGY.md). Rules for AI agents: [`AGENTS.md`](AGENTS.md).

## Deploy on the existing Cloudflare Worker (free)
The live public URL is `https://paintcoder.raybg.workers.dev`. The existing Worker serves static assets. The repository now includes `wrangler.jsonc` and `.assetsignore`. Cloudflare Workers Builds has a GitHub configuration for this repo and `main`; confirm the Cloudflare GitHub App authorization and a successful push-triggered build before relying on automatic publishing.

## Before launch
- [ ] Only add cryptocurrency addresses after verifying the wallet and exact network. Do not show placeholders as payment options.
- [ ] Contact form: follow [docs/CONTACT_SETUP.md](docs/CONTACT_SETUP.md), then test one English and one Spanish submission and confirm both appear in Forminit.
- [ ] Send a tiny test transaction to each address and confirm it arrives.
- [ ] Upload `assets/me.jpg` (real photo painting a house), `assets/og.png` (1200x630) and the QR images (`qr-bep20.png`, `qr-trc20.png`, `qr-btc.png`, exported from your wallet app).
- [ ] Open the site on your phone with your real connection and check it loads fast.

## Post photos and updates from your phone (the wall)
1. GitHub, Settings, Developer settings, Personal access tokens, Fine-grained tokens, Generate new token. Repository access: only `paintcoder`. Permissions, Repository: **Contents: Read and write**. Choose the longest expiry.
2. Open `https://paintcoder.raybg.workers.dev/admin/`, paste the token for this browser session only.
3. Write a post (English, and Spanish if you want), pick up to 4 photos, preview/remove/reorder them, add descriptive alt text, and tap Publish. Photos are resized and re-encoded on the phone before upload.
4. The same page updates the progress bar and ledger on the configured Git branch. A change is public only after the Cloudflare build finishes successfully.

Fallback: edit `data/wall.json` and upload images to `assets/wall/` with the GitHub app or website.

## Contact form setup
See [docs/CONTACT_SETUP.md](docs/CONTACT_SETUP.md). Forminit receives direct browser submissions through its official SDK; no API key or Cloudflare Worker endpoint is required.

## Optional: live chat
A real-time chat widget (for example Tawk.to, free) can be added later, loaded only when a visitor taps "Chat", so the page stays light. The current default is the message form; it is not live until a valid provider key is configured and tested.

## Docs
- [`AGENTS.md`](AGENTS.md): context, decisions and rules for any AI continuing this project.
- [`docs/STRATEGY.md`](docs/STRATEGY.md): distribution plan, psychology, post drafts, metrics.
