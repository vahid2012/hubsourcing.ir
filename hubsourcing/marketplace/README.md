# HubSourcing Domestic B2B Marketplace — Phase 1

## Product decisions
- Initial market: wholesale trade inside Iran.
- UI languages: Persian and English, with separate crawlable routes.
- Buyers and suppliers can submit listings without accounts. Sell offers identify the submitter as a direct manufacturer or supplier/trader; every listing records country and city.
- Every submission enters `pending`; public API returns only `approved` records.
- Submitter name, company, phone, WhatsApp number and email are private fields and are never included in the public listing response. After a successful submission, the form offers a prefilled WhatsApp message to the administrator; the submitter must tap the link and press Send in WhatsApp.
- Public contact CTA is the HubSourcing trade desk, not the submitter's number.

## Routes
- `/marketplace/` and `/en/marketplace/`: marketplace landing pages.
- `/marketplace/submit/` and `/en/marketplace/submit/`: no-account listing forms.
- `/api/listings`: public approved-listings API and new submission endpoint.
- `/api/admin/listings`: token-protected moderation API.
- `/marketplace/admin/`: Persian moderation dashboard (requires the Worker API route and `ADMIN_TOKEN`).

## Data model
Apply `schema.sql` to a Cloudflare D1 database. Existing databases must also apply migrations `0002_add_whatsapp_phone.sql`, `0003_add_supplier_type_country_city.sql`, `0004_submission_rate_limits.sql`, `0005_add_country_code.sql` and `0008_add_listing_barter.sql`. Contact data is stored in the private D1 table and excluded from public SELECT responses. Keep admin credentials in Worker secrets, never in Git.

## Deployment prerequisites

### Cloudflare status (2026-12-28)
- The Worker script `hubsourcing-marketplace-api` has been uploaded to the Cloudflare account and is bound to the existing D1 database.
- `ADMIN_TOKEN` has been generated randomly and stored as a Worker secret; its value is intentionally not committed or echoed.
- `ADMIN_WHATSAPP_NUMBER` and `ALLOWED_ORIGIN` are configured as Worker variables; CORS permits both `https://hubsourcing.ir` and `https://www.hubsourcing.ir`.
- `RATE_LIMIT_SECRET` is stored as a separate Worker secret and used for keyed HMAC IP pseudonyms.
- Production Worker routes are attached for both `hubsourcing.ir` and `www.hubsourcing.ir`: `/api/*`, `/marketplace-listings-sitemap.xml` and `/marketplace/listing/*`. The workers.dev subdomain remains disabled; the custom-domain routes serve production traffic.
- Turnstile widget `HubSourcing marketplace listing forms` has been created for `hubsourcing.ir` and `www.hubsourcing.ir` in Managed mode. Its public sitekey is embedded in both forms and its secret is stored as the Worker secret `TURNSTILE_SECRET`. The Worker verifies token success, hostname and action (`listing_submit`) and fails closed if the secret or valid token is missing.
- Per-IP rate limiting is implemented in D1: five submissions per minute, using an HMAC-SHA-256 digest of the client IP with a private `RATE_LIMIT_SECRET` Worker secret (raw IP is not stored and the digest is not reversible without the secret). Migration 0004 has been applied to the connected D1 database. Cloudflare edge-level WAF/rate limiting is still recommended as a second layer.
- `worker.js` is the canonical deployable JavaScript entry point and `wrangler.toml` points to it. `worker.ts` is a partial typed reference, not a complete mirror of all production API handlers; keep this limitation in mind when editing.

1. D1 database `hubsourcing-marketplace` has been created in Cloudflare (WEUR) and `schema.sql` has been applied.
2. The D1 database ID is now recorded in `wrangler.toml`. Apply migrations `0002_add_whatsapp_phone.sql`, `0003_add_supplier_type_country_city.sql` and `0004_submission_rate_limits.sql` to existing D1 databases before deploying the updated Worker.
3. For a fresh environment, set `ADMIN_TOKEN` as a Worker secret using a strong random value. The current Cloudflare account already has this secret configured. Set `ADMIN_WHATSAPP_NUMBER` as a Worker variable in international format (digits only).
4. Turnstile is configured for `hubsourcing.ir` and `www.hubsourcing.ir`: the public sitekey is embedded in both forms and the secret is stored as Worker secret `TURNSTILE_SECRET`. If domains change, update the widget hostnames and the Worker's hostname allowlist.
5. The Worker is deployed to the production custom-domain routes listed above. D1-backed throttling uses a private HMAC secret. Both apex and `www` origins are permitted. Before changing production bindings or form workflows, run end-to-end checks for listing submission, private-field isolation, admin approval, public visibility, CORS and rate limiting.
6. Test submission, private-field isolation, admin approval, public listing visibility, CORS and rate limiting before advertising the form.

## Security and launch gates
- Do not expose D1 admin endpoints to browsers without the bearer token.
- Do not put contact details in public HTML, JSON, metadata, sitemap or structured data.
- D1 throttling currently limits each client IP HMAC to five submissions per rolling minute bucket. Add Cloudflare edge WAF/rate limiting rules as a second layer before production launch.
- Turnstile's public sitekey is embedded in both forms and `TURNSTILE_SECRET` is stored as a Worker secret. Both forms send the token for server-side verification and reset the widget after a failed submission so the user can retry.
- A Persian moderation dashboard is available at `/marketplace/admin/`. It accepts the existing `ADMIN_TOKEN` in-memory for the current tab only and calls the protected moderation API; it does not store the token in localStorage/sessionStorage.
- The dashboard is a lightweight bearer-token interface, not an identity provider or multi-user role system. Restrict access to trusted devices, keep the token private, and rotate it immediately if exposed.
- Add image upload to private R2 with file-type, size and malware checks in a later milestone.
- Obtain legal review for privacy notice, consent wording, brokerage terms and commission agreement.
- Never publish unreviewed listings. The API intentionally returns only approved records.

## Current scope
This phase adds the bilingual marketplace entry points, no-account form UI, D1 schema and Worker API source. The Worker script is uploaded to Cloudflare but intentionally has no public route yet. The form becomes operational only after the production API route is attached and end-to-end tests pass. Turnstile and D1-backed throttling are configured; the admin dashboard still requires the administrator's bearer token.
