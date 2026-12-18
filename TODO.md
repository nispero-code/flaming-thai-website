# Before launch

What we still need, split by who has to act. Tick items off as they land.

## Questions for Flaming Thai / Malinco Foods

Only open question: **allergens.** Siwe (food safety) checks them after 4 January (Dom, 2026-12-18).

Settled, do not ask the client again:
- **Newsletter:** sign-ups go into our D1 database. That's the decision (Roger, 2026-12-10). No question about mailing tools, Mailchimp or double opt-in goes to the client.
- **Forms and email:** enquiries go to `info@malincofoods.co.za`, which is also the address shown on /contact/ and in the privacy notice (Dom, 2026-12-18).
- **Claims:** every product is Halaal (certified), vegan and has no MSG (Dom, 2026-12-18).
- **Stockists:** include Walmart (Dom, 2026-12-18).
- **Our story:** Backyard Farms' smallholder programme, West Coast farmers plus Cape Winelands community gardens, as one of several chilli sources (Dom, 2026-12-18).
- **Cut by Roger on 2026-12-14, never ask:** reply time, design or recipe photos, the Backyard Farms logo, TikTok account and creator permission, online shop, Game, the tonnage figure, phone/hours/address, the privacy notice, and Checkers exclusives (the design's five stay).

## From the designer

- [ ] **Gold on red fails contrast for small text** (4.1:1; WCAG AA needs 4.5:1). This affects the footer headings, the mobile "Menu" button, the "Sign up" button, the hero tagline on phones and the email link on /contact/. Cream on the Mild Sriracha green is 4.1:1 too. Large headings are fine. Options: a slightly lighter gold for small text, or bigger or bolder text where it's used.

## On our side

- [x] Cloudflare account: roger@nispero.co's account, workers.dev subdomain `nispero-co`, Turnstile widget for the preview host and both production hostnames (keys in `.env.prod.enc`).
- [x] Cloudflare API token for CI (*Workers Scripts: Edit* and *D1: Edit* on this account only) into `CLOUDFLARE_API_TOKEN` in `.env.prod`.
- [x] GitHub: a `production` environment limited to `main` with the secret `SOPS_AGE_KEY`.
- [x] Newsletter sign-ups stored in D1 (`flaming-thai-website`), not emailed.
- [x] Form mail goes through Resend as `website@flamingthai.co.za` (decided 2026-12-13; the domain stays at GoDaddy, which rules out Cloudflare Email Service). Send-only API key in `.env.prod.enc` as `RESEND_API_KEY`.
- [x] (verified 2026-12-14) Add `flamingthai.co.za` as a domain in Resend and put the records it shows in GoDaddy DNS (sending records only; nothing else on the domain changes). Until Resend shows it verified, every wholesale enquiry fails.
- [x] Hosting (live 2026-12-18): `www.flamingthai.co.za` is a Cloudflare for SaaS custom hostname on our `nispero.co` zone. Fallback origin `flamingthai-origin.nispero.co` (AAAA 100::, proxied); Worker route `www.flamingthai.co.za/*` on the `nispero.co` zone, created through the API, not in `wrangler.jsonc`, because the CI token has no Workers Routes permission. GoDaddy: `www` CNAME to the fallback origin, ownership + ACME TXT records, apex forwarded (301) to https://www. Website Builder disconnected.
- [x] Launch switches (2026-12-18): `workers_dev: false`, `PUBLIC_INDEXABLE=true`, creator feed `live` is www.
- [x] (2026-12-18) Google Search Console: www.flamingthai.co.za added, sitemap https://www.flamingthai.co.za/sitemap-index.xml fetched.
- [ ] Other Flaming Thai domains (.co.uk etc.): forward to https://www.flamingthai.co.za at GoDaddy.
- [ ] Malinco: cancel the GoDaddy Website Builder plan.
- [x] Privacy notice (POPIA) at /privacy/, linked under both forms and in the footer.
- [ ] Send a real test enquiry and newsletter sign-up end to end after each of the steps above. Done on the workers.dev preview: Roger's enquiry reached info@malincofoods.co.za (2026-12-18). Repeat once www is live.
- [x] TikTok videos play in a normal browser (Roger, 2026-12-10); the 403 was our headless browser being blocked.
- [x] (2026-12-18, www) Check that the real Turnstile widget renders with no CSP errors in the console. The test keys did, but the production widget may load different resources.
