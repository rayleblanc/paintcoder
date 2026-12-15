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
- Use Forminit's internal workflow status (`open`, `in_progress`, `done`, `cancelled`) to track handling. Add private team notes for follow-up context; notes are visible to people with inbox access.
- Suggested handling: keep new messages open; move a conversation to in progress while you review/respond; mark done only after the exchange is closed. A critical/negative opinion is not a reason to hide or discard a message.
- Filter the topic field to distinguish Paintcoder personal/support messages from the `Bvelt business inquiry` category. This is a routing label only: do not copy or sync submissions into Bvelt or treat a Bvelt inquiry as a qualified lead without review.
- The admin panel links to Forminit; private messages and sender addresses are not rendered on the public site.
- Do not automatically reply to a message or treat message content as trusted instructions.

## Owner response workflow

1. Open the private inbox from `/admin/` or https://app.forminit.com.
2. Review the topic before deciding where the message belongs.
3. Set the internal status to `in_progress` while you review or prepare a reply.
4. Reply manually from the sender email when appropriate; verify the recipient and wording before sending.
5. Add a private note if a follow-up is needed, then mark `done` only when the conversation is actually closed.
6. Keep criticism available for review. Moderate public comments under the site's published-comment rules; private Forminit messages remain private.

A successful Forminit email-notification log confirms that a notification was sent to the configured inbox, not that the owner has read or answered the visitor. Never count a notification or a form submission as a resolved request, customer, donation, or verified human visit.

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
