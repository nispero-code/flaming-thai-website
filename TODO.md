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

- [ ] **Game?** We took "Walmart" off the stockist list: it doesn't trade under its own name in South Africa (it owns Makro, already listed, and Game). Are the sauces in Game too?
- [ ] **Checkers exclusives:** the design says Extra Hot Sriracha, Extra Hot Sriracha Mayo, Mild Sriracha, Sriracha Ketchup and Sweet Chilli. The previous site said only Mild Sriracha, Sriracha Ketchup and Sweet Chilli. Which is right? The product pages say "Checkers only" for the design's five.
- [ ] **Product pages** (/sauces/…): descriptions, ingredients, allergens and sizes come from the label artwork via the old site. Please check them, and give the heat level for the sauces that have none (Sriracha, Sriracha Ketchup, Korean Gochujang, Asian Sticky BBQ, both sweet chillis).
- [ ] **Claims on /our-story/:** "Vegan", "No added MSG" and "SANHA Halaal". Do these apply to the whole range, including the mayos? SANHA allows its name only with a current certificate.
- [ ] **"10 to 12 tonnes of chillies"** from the West Coast farm: OK to publish?
- [ ] Office phone `021 701 0640`, office hours 08:00 – 16:00, and the address 11 Westlake Drive, Westlake.

### Privacy (POPIA)

- [ ] **Check the privacy notice** at /privacy/. It names Malinco Foods (Pty) Ltd as responsible for the form data and Dom (`dom@malincofoods.co.za`, 021 701 0640) as the contact for privacy requests. Correct?
- [ ] **Newsletter consent:** anyone can type someone else's address into the sign-up. Before an address on the stored list gets a newsletter, it needs a confirmation email (double opt-in), which a mailing tool does for you.

## From the designer

- [ ] **Gold on red fails contrast for small text** (4.1:1; WCAG AA needs 4.5:1). This affects the footer headings, the mobile "Menu" button, the "Sign up" button, the hero tagline on phones and the email link on /contact/. Cream on the Mild Sriracha green is 4.1:1 too. Large headings are fine. Options: a slightly lighter gold for small text, or bigger or bolder text where it's used.

## On our side

- [x] Cloudflare account: roger@nispero.co's account, workers.dev subdomain `nispero-co`, Turnstile widget for the preview host and both production hostnames (keys in `.env.prod.enc`).
- [x] Cloudflare API token for CI (*Workers Scripts: Edit* and *D1: Edit* on this account only) into `CLOUDFLARE_API_TOKEN` in `.env.prod`.
- [x] GitHub: a `production` environment limited to `main` with the secret `SOPS_AGE_KEY`.
- [x] Newsletter sign-ups stored in D1 (`flaming-thai-website`), not emailed.
- [x] Form mail sends from `website@forms.nispero.co` (Cloudflare Email Service on our `nispero.co`, ready 2026-12-11). `flamingthai.co.za` stays at GoDaddy, and Email Service only sends from domains on Cloudflare. Decided 2026-12-11 to keep it that way; sending as Flaming Thai would need a second mail provider (e.g. Resend) with records at GoDaddy.
- [ ] Dom added in Cloudflare 2026-12-11 (verification email sent). Have Dom click Cloudflare's one-time "verify this address" link for `dom@malincofoods.co.za`, then send a test enquiry. Recipients live in two places in `wrangler.jsonc` (`vars` and `send_email.allowed_destination_addresses`); keep them in step.
- [ ] Hosting: the domain stays at GoDaddy (their DNS stays theirs). `www.flamingthai.co.za` is the site's address:
  - Serve it as a Cloudflare for SaaS custom hostname on our `nispero.co` zone, routed to this Worker.
  - At GoDaddy: a CNAME for `www` plus the TXT validation records Cloudflare gives, and forward the bare `flamingthai.co.za` to `https://www.flamingthai.co.za` (check that the forward works over HTTPS too).
  - Disconnect the GoDaddy Website Builder site from the domain.
- [ ] Launch day: set `workers_dev: false` (otherwise the workers.dev copy stays public), set `PUBLIC_INDEXABLE=true`, point `live` in `src/data/creator-feed.json` at `https://www.flamingthai.co.za` (the daily creator-video check reads the live site there), and submit the sitemap in Google Search Console.
- [x] Privacy notice (POPIA) at /privacy/, linked under both forms and in the footer.
- [ ] Send a real test enquiry and newsletter sign-up end to end after each of the steps above.
- [x] TikTok videos play in a normal browser (Roger, 2026-12-10); the 403 was our headless browser being blocked.
- [ ] Check that the real Turnstile widget renders with no CSP errors in the console. The test keys did, but the production widget may load different resources.
