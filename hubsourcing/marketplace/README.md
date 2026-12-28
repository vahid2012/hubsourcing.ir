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

## Data model
Apply `schema.sql` to a Cloudflare D1 database. Existing databases must also apply migrations `0002_add_whatsapp_phone.sql` and `0003_add_supplier_type_country_city.sql`. Contact data is stored in the private D1 table and excluded from public SELECT responses. Keep admin credentials in Worker secrets, never in Git.

## Deployment prerequisites
1. D1 database `hubsourcing-marketplace` has been created in Cloudflare (WEUR) and `schema.sql` has been applied.
2. The D1 database ID is now recorded in `wrangler.toml`. Apply migrations `0002_add_whatsapp_phone.sql` and `0003_add_supplier_type_country_city.sql` to existing D1 databases before deploying the updated Worker.
3. Set `ADMIN_TOKEN` as a Worker secret using a strong random value. Set `ADMIN_WHATSAPP_NUMBER` as a Worker variable to the administrator's WhatsApp number in international format (digits only, e.g. 98912xxxxxxx).
4. Configure a Turnstile widget and set `TURNSTILE_SECRET`; until enabled, basic honeypot and server-side validation are active.
5. Deploy the Worker and bind route `hubsourcing.ir/api/*`.
6. Test submission, private-field isolation, admin approval, public listing visibility, CORS and rate limiting before advertising the form.

## Security and launch gates
- Do not expose D1 admin endpoints to browsers without the bearer token.
- Do not put contact details in public HTML, JSON, metadata, sitemap or structured data.
- Add Cloudflare rate limiting/WAF rules before production launch.
- Configure Turnstile on both forms before accepting public traffic.
- Add an admin UI with secure authentication and role-based access; current admin API is an integration foundation, not a finished dashboard.
- Add image upload to private R2 with file-type, size and malware checks in a later milestone.
- Obtain legal review for privacy notice, consent wording, brokerage terms and commission agreement.
- Never publish unreviewed listings. The API intentionally returns only approved records.

## Current scope
This phase adds the bilingual marketplace entry points, no-account form UI, D1 schema and Worker API source. The Worker is not deployed by this commit; the form becomes operational only after the Cloudflare resources and route are provisioned and tested.
