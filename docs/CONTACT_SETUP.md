# Paintcoder contact form setup

The bilingual contact form uses Web3Forms. It forwards visitor messages to the email address verified in the Web3Forms account. It is not a live chat; replies are written manually from the inbox.

## Why Web3Forms

- The free plan currently includes 250 submissions per month and does not require a credit card.
- It is designed for static sites: the browser sends the form directly to Web3Forms.
- The access key is a public form identifier, not an email password or secret API credential. Web3Forms explicitly says it can appear in client-side HTML.
- Do not proxy free-plan submissions through a Cloudflare Worker. Web3Forms says server-side submissions require a paid plan and IP allowlisting.

Official references:
- https://web3forms.com/pricing
- https://docs.web3forms.com/getting-started/installation
- https://docs.web3forms.com/getting-started/faq
- https://docs.web3forms.com/getting-started/api-reference

## One-time owner setup

1. Open https://web3forms.com/ and choose Create your Form.
2. Enter the inbox address where you want messages delivered.
3. Verify that email address using the message Web3Forms sends you.
4. Copy the generated Access Key. It is not your Gmail password.
5. In GitHub, open index.html and es/index.html.
6. Replace PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE in both files with the same Access Key.
7. Commit the changes. Cloudflare Workers Builds should deploy from main.
8. Submit one test message from the English page and one from the Spanish page. Confirm both arrive in the intended inbox. Check Spam if one is missing.

## What visitors can send

The form has categories for questions, practical offers, feedback, critical feedback, press/creator enquiries and other messages. Name is optional; email and message are required. The visitor's email is used as the reply-to address.

The form sends messages directly from the visitor's browser to Web3Forms over HTTPS. The form handler (js/contact.js) displays success/failure feedback and does not store messages in Paintcoder or publish them on the wall.

## Cloudflare variables

No Cloudflare secret or Worker environment variable is required for Web3Forms. Do not create WEB3FORMS_ACCESS_KEY as a Cloudflare secret for this free-plan integration. The public Access Key belongs in the two HTML forms, as Web3Forms documents.

A later optional Cloudflare Turnstile integration would require a public site key in HTML and a private secret in a server-side verifier. Do not add those until spam becomes a real problem and the full integration is implemented.
