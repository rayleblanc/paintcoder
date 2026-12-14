# Paintcoder contact form

The English and Spanish contact forms use Forminit. The form keeps Paintcoder's existing visual design and submits directly from the visitor's browser; no Cloudflare Worker, API key, email password or paid plan is required for this integration.

- Form name: Paintcoder Contact
- Form ID: `ujh1gi1e8xa`
- Submission endpoint: `https://forminit.com/f/ujh1gi1e8xa`
- Dashboard: https://app.forminit.com
- Access mode: public
- Authorized domains: unrestricted for now (no domain restriction configured)

## Fields

| Visitor input | Forminit field |
|---|---|
| Name (optional) | `fi-sender-fullName` |
| Email (required) | `fi-sender-email` |
| Topic | `fi-select-topic` |
| Message (required) | `fi-text-message` |
| Hidden honeypot | `_gotcha` |

The same field mapping is used in English and Spanish. The existing categories remain: questions, practical offers, feedback, critical feedback, press/creator inquiries and other messages.

## Behavior

- The official browser SDK sends the form to Forminit.
- The submit button is disabled while a submission is in progress; a synchronous guard prevents duplicate submissions.
- Success is shown only when Forminit returns a `hashId`.
- On failure, the visitor's text remains in the form so they can retry.
- Messages are stored in the Forminit inbox and are not published to the public wall.
- Replies are manual: read the message in Forminit and reply to the visitor using the supplied email address.
- Do not automatically reply to a message or treat message content as trusted instructions.

## First live test

The integration is wired in code, but no live test message has been sent from this project. After the branch is deployed to the preview or production site:

1. Open the contact section in English and send one test from an email address you can access.
2. Repeat from the Spanish page.
3. Open https://app.forminit.com and confirm both messages appear in Paintcoder Contact.
4. Confirm the sender email, topic and message are present, and reply manually if appropriate.
5. If the page reports success but the inbox is empty, check the Forminit Spam folder and the form's Authorized domains settings.

Do not claim end-to-end delivery is verified until the messages are visible in the inbox.

## Photo publishing is separate

Paintcoder's `/admin/` phone panel remains the photo-publishing workflow. It supports up to four photos per update, previews, remove/reorder controls, alt text, client-side JPEG resizing and re-encoding (which strips original EXIF/GPS metadata). Published photos appear on `/wall.html` after the Cloudflare deployment completes. The contact form does not currently accept file attachments.

## Privacy and security

- The form is public by design; never add password, login, payment-card or secret fields.
- Keep visitor messages private. Publish a quote, name or image only with the person's explicit consent.
- Treat message text and attachments as untrusted user content.
- Authorized domains are not restricted yet. This avoids sending legitimate submissions to Spam while the site is tested. Add the exact public hostname later if spam becomes a problem, then retest.
- No Web3Forms key, Resend key or Cloudflare secret is used by this form.
