BACKERSPRING GROWTH — DYNAMIC WEBSITE STARTER

This package keeps the existing six-page website and adds a Cloudflare Worker API, D1 enquiry storage, and a password-protected admin page.

IMPORTANT: This is a starter implementation, not yet deployed. Do not publish until the setup below is complete and tested.

FILES
- public/: website pages and assets; /admin.html is the private enquiry dashboard entry page.
- worker.js: enquiry API, admin login and protected enquiry listing.
- schema.sql: D1 table definition.
- wrangler.jsonc: Workers Static Assets and D1 configuration.

CLOUDFLARE SETUP
1. In Cloudflare, create a D1 database named backerspring-enquiries.
2. Open its Console and run the SQL in schema.sql.
3. Copy its database ID into wrangler.jsonc replacing REPLACE_WITH_D1_DATABASE_ID.
4. In Cloudflare Workers & Pages, create/connect a Worker project from this GitHub repository. Configure it as a Worker with Static Assets (not a Pages-only static deployment).
5. Add Worker secrets ADMIN_PASSWORD (a long unique password) and SESSION_SECRET (a separate random secret, at least 32 characters). Never put these values in GitHub.
6. Set variable ENQUIRY_TO=hello@backerspringgrowth.com.
7. For email notifications, configure Resend: verify a sender domain and add secret RESEND_API_KEY plus variable EMAIL_FROM using the verified sender, e.g. BackerSpring Growth <enquiries@backerspringgrowth.com>. Do not use the Resend test sender for production.
8. Deploy, test /api/health, submit a test enquiry, sign in at /admin.html, and confirm the enquiry appears. Confirm email delivery separately.
9. Only after tests pass, attach backerspringgrowth.com to the Worker and verify HTTPS. Preserve existing Zoho MX, SPF, DKIM and other mail DNS records.

SECURITY NOTES
- Admin API uses an HMAC-signed 8-hour session token. Use a strong unique ADMIN_PASSWORD and SESSION_SECRET.
- The dashboard is not linked from public navigation; still protect access and consider Cloudflare Access as an additional layer.
- Add rate limiting/Turnstile before public launch to reduce spam.
- Email notification is optional; enquiry data is saved in D1 even if email provider setup is absent or fails.
- Admin dashboard currently supports viewing up to 200 enquiries; no editing/deleting or CSV export yet.

The current code is a foundation and needs deployment configuration and live testing before it is production-ready.


RESEND BRANDED EMAIL UPDATE
---------------------------
The Worker now sends two branded HTML emails after an enquiry is successfully saved to D1:
1. A structured enquiry notification to ENQUIRY_TO (defaults to hello@backerspringgrowth.com), with the visitor's email as reply-to.
2. A confirmation email to the visitor, thanking them and explaining that the team will review their enquiry and respond shortly.

Cloudflare Production variables/secrets required:
- RESEND_API_KEY: Secret containing the Resend API key.
- EMAIL_FROM: BackerSpring Growth <enquiries@notify.backerspringgrowth.com> (Text variable; this sender must belong to the verified Resend sending domain).
- ENQUIRY_TO: hello@backerspringgrowth.com (Text variable; existing value should be retained).

The branded emails use the hosted logo at https://backerspringgrowth.com/assets/backerspring-horizontal-logo.png and a green, cream and orange palette. Email sending failures are logged separately; the enquiry remains saved in D1.

Deployment: replace the Worker source in the existing GitHub repository with this updated worker.js, commit and push, then confirm the Cloudflare Worker deployment succeeds. Do not replace the existing D1 database, database ID, ADMIN_PASSWORD, SESSION_SECRET, or DNS records.
