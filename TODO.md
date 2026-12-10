# Before launch

What we still need, split by who has to act. Tick items off as they land.

## Questions for Flaming Thai / Malinco Foods

Decided 2026-12-10: we launch without waiting for these, then send them all in one email once the site is up. Everything below is that email's content. Until they answer, every wholesale enquiry goes to Dom and newsletter sign-ups are stored in our database (see "Newsletter sign-ups" in the README).

### Forms and email

- [ ] **Wholesale enquiries go to `dom@malincofoods.co.za`.** Is that right, or should others get them too? The form promises a reply "within two working days"; OK?
- [ ] **Newsletter: do you use a mailing tool** (Mailchimp, Klaviyo or similar)? Sign-ups are kept in a list on our side for now. Nobody on it has confirmed their address yet, so it can't be mailed as it is: a mailing tool's confirmation email (double opt-in) fixes that, and we'll move the list over.
- [ ] **`info@flamingthai.co.za` can't receive mail today.** The domain has no mail (MX) records, so anything sent to the "General enquiries" address on the contact page bounces. Tell us where that address should be delivered (e.g. forward to an existing Malinco mailbox), or which address to show instead.
- [ ] **Cancel the GoDaddy Website Builder plan** now that the new site is live, so you stop paying for it.

### Content

- [ ] **Story photos** (placeholders on /our-story/):
  - The West Coast family on their farm, picking chillies with the vineyards behind. 4:5 portrait. Their permission, and whether to name them.
  - A Backyard Farms partner in her backyard plot with young chilli plants. 4:5 portrait. Her permission.
  - Backyard Farms logo with its ™, exactly as supplied (SVG preferred).
- [ ] **Recipe photos** for the seven recipes marked "Photo to come".
- [ ] **The recipes themselves:** ingredients and method for all eight. Without them there are no recipe pages: the cards on /recipes/ and on the product pages don't open a recipe yet. (The design itself marks "Gochujang sticky ribs" as a placeholder.)
- [ ] **Flaming Thai's own TikTok account**, for the "Follow" links in the footer. We only have Instagram (`@flaming_thai`).
- [ ] **Permission from the TikTok creators** (`@pleasure_98`, `@bukeka_mazibuko`, `@temiecash_`, `@cookingwith_gaylin`) to show their video covers on the site.
- [ ] **Online shop?** "Shop sauces" goes to the stockist list because there's no web shop. If there is one (Takealot, own store), send the link.

### Facts to confirm

- [ ] **"Walmart" in the stockist list.** Walmart doesn't trade under its own name in South Africa (it owns Makro and Game through Massmart). Should it be Game, or removed?
- [ ] **Checkers exclusives:** the design says Extra Hot Sriracha, Extra Hot Sriracha Mayo, Mild Sriracha, Sriracha Ketchup and Sweet Chilli. The previous site said only Mild Sriracha, Sriracha Ketchup and Sweet Chilli. Which is right? The product pages say "Checkers only" for the design's five.
- [ ] **Product pages** (/sauces/…): descriptions, ingredients, allergens and sizes come from the label artwork via the old site. Please check them, and give the heat level for the sauces that have none (Sriracha, Sriracha Ketchup, Korean Gochujang, Asian Sticky BBQ, both sweet chillis).
- [ ] **Claims on /our-story/:** "Vegan", "No added MSG" and "SANHA Halaal". Do these apply to the whole range, including the mayos? SANHA allows its name only with a current certificate.
- [ ] **"10 to 12 tonnes of chillies"** from the West Coast farm: OK to publish?
- [ ] Office phone `021 701 0640`, office hours 08:00 – 16:00, and the address 11 Westlake Drive, Westlake.

### Privacy (POPIA)

- [ ] **Who is the responsible party** for personal information collected by the forms (Malinco Foods (Pty) Ltd?), and a contact for privacy requests. We'll add a short privacy notice and the consent line under the newsletter form.
- [ ] **Newsletter consent:** anyone can type someone else's address into the sign-up. Before an address on the stored list gets a newsletter, it needs a confirmation email (double opt-in), which a mailing tool does for you.

## From the designer

- [ ] **Gold on red fails contrast for small text** (4.1:1; WCAG AA needs 4.5:1). This affects the footer headings, the mobile "Menu" button, the "Sign up" button, the hero tagline on phones and the email link on /contact/. Cream on the Mild Sriracha green is 4.1:1 too. Large headings are fine. Options: a slightly lighter gold for small text, or bigger or bolder text where it's used.

## On our side

- [x] Cloudflare account: roger@nispero.co's account, workers.dev subdomain `nispero-co`, Turnstile widget for the preview host and both production hostnames (keys in `.env.prod.enc`).
- [x] Cloudflare API token for CI (*Workers Scripts: Edit* and *D1: Edit* on this account only) into `CLOUDFLARE_API_TOKEN` in `.env.prod`.
- [ ] GitHub: a `production` environment limited to `main` with the secret `SOPS_AGE_KEY`.
- [x] Newsletter sign-ups stored in D1 (`flaming-thai-website`), not emailed.
- [ ] Move `flamingthai.co.za` DNS to Cloudflare (nameservers at GoDaddy; Roger has access). Last step before launch. There are no email records on the domain, so nothing else breaks; the GoDaddy site stops being served.
- [ ] Onboard `flamingthai.co.za` to Cloudflare Email Service (needs the DNS move; sends as `website@flamingthai.co.za`), have Dom click Cloudflare's one-time "verify this address" link, and send a test enquiry. Recipients live in two places in `wrangler.jsonc` (`vars` and `send_email.allowed_destination_addresses`); keep them in step.
- [ ] Launch day: add `routes: [{ "pattern": "flamingthai.co.za", "custom_domain": true }]` to `wrangler.jsonc` plus a www → apex redirect rule, set `workers_dev: false` (otherwise the workers.dev copy stays public), set `PUBLIC_INDEXABLE=true`, and submit the sitemap in Google Search Console.
- [ ] Write the privacy page (POPIA) and link it under both forms, once Flaming Thai has answered the privacy questions above.
- [ ] Send a real test enquiry and newsletter sign-up end to end after each of the steps above.
- [ ] In a normal browser, check that a TikTok video plays when its card is clicked. From our headless test browser TikTok's player answered 403 (`player_sdk_error 1004`), which is probably bot blocking but isn't confirmed.
- [ ] Check that the real Turnstile widget renders with no CSP errors in the console. The test keys did, but the production widget may load different resources.
