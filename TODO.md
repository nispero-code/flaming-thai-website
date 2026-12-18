# Before launch

What we still need, split by who has to act. Tick items off as they land.

## Questions for Flaming Thai / Malinco Foods

Decided 2026-12-10: we launch without waiting for these, then send them all in one email once the site is up. Everything below is that email's content. Until they answer, every wholesale enquiry goes to Dom and newsletter sign-ups are stored in our database (see "Newsletter sign-ups" in the README).

### Forms and email

- [x] **Wholesale enquiries go to `info@malincofoods.co.za`** (confirmed by Dom 2026-12-18; both addresses on /contact/ show it too). Still open: is the "reply within two working days" promise OK? The form promises a reply "within two working days"; OK?
- [ ] **Newsletter: do you use a mailing tool** (Mailchimp, Klaviyo or similar)? Sign-ups are kept in a list on our side for now. Nobody on it has confirmed their address yet, so it can't be mailed as it is: a mailing tool's confirmation email (double opt-in) fixes that, and we'll move the list over.
- [x] ~~`info@flamingthai.co.za` can't receive mail today.~~ /contact/ shows `info@malincofoods.co.za` instead (Dom, 2026-12-18). The domain has no mail (MX) records, so anything sent to the "General enquiries" address on the contact page bounces. Tell us where that address should be delivered (e.g. forward to an existing Malinco mailbox), or which address to show instead.
- [ ] **Cancel the GoDaddy Website Builder plan** now that the new site is live, so you stop paying for it.

### Content

- [ ] **Story photos** (placeholders on /our-story/):
  - The West Coast family on their farm, picking chillies with the vineyards behind. 4:5 portrait. Their permission, and whether to name them.
  - A Backyard Farms partner in her backyard plot with young chilli plants. 4:5 portrait. Her permission.
  - [x] Backyard Farms logo: on the page as supplied (JPEG, 2026-12-15). An SVG would be sharper if they have one.
- [ ] **Recipe photos** for the seven recipes marked "Photo to come".
- [x] **The recipes themselves:** ingredients, method and a tip for all ten, from `Flaming_Thai_website_recipes.pdf` (2026-12-15). Still open from that document: allergen lines once the packaging is checked, heat labels from the brand's heat ladder, and the Unsplash/Pexels licence and source link for each photo.
- [ ] **Flaming Thai's own TikTok account**, for the "Follow" links in the footer. We only have Instagram (`@flaming_thai`).
- [ ] **Permission from the TikTok creators** (`@pleasure_98`, `@bukeka_mazibuko`, `@temiecash_`, `@cookingwith_gaylin`) to show their video covers on the site.
- [ ] **Online shop?** There is no web shop, so the site has no "Shop sauces" button (the header button is now "Contact"). If there is one (Takealot, own store), send the link.

### Facts to confirm

- [x] **Walmart is back on the stockist list** (Dom, 2026-12-18). Old question: we took "Walmart" off the stockist list: it doesn't trade under its own name in South Africa (it owns Makro, already listed, and Game). Are the sauces in Game too?
- [ ] **Checkers exclusives:** the design says Extra Hot Sriracha, Extra Hot Sriracha Mayo, Mild Sriracha, Sriracha Ketchup and Sweet Chilli. The previous site said only Mild Sriracha, Sriracha Ketchup and Sweet Chilli. Which is right? The product pages say "Checkers only" for the design's five.
- [ ] **Product pages** (/sauces/…): descriptions, ingredients, allergens and sizes come from the label artwork via the old site. Please check them, and give the heat level for the sauces that have none (Sriracha, Sriracha Ketchup, Korean Gochujang, Asian Sticky BBQ, both sweet chillis).
- [x] **Halaal (certified), vegan and no MSG apply to every product** (Dom, 2026-12-18); "Halaal certified" is now on every sauce page. Allergens: Siwe (food safety) checks them after 4 January. Old question: "Vegan", "No added MSG" and "SANHA Halaal". Do these apply to the whole range, including the mayos? SANHA allows its name only with a current certificate.
- [x] ~~"10 to 12 tonnes" from the West Coast farm~~: the story now says the West Coast farmers are part of Backyard Farms' smallholder programme, one of several sources (Dom, 2026-12-18). Tonnage dropped.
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
- [x] Form mail goes through Resend as `website@flamingthai.co.za` (decided 2026-12-13; the domain stays at GoDaddy, which rules out Cloudflare Email Service). Send-only API key in `.env.prod.enc` as `RESEND_API_KEY`.
- [ ] Add `flamingthai.co.za` as a domain in Resend and put the records it shows in GoDaddy DNS (sending records only; nothing else on the domain changes). Until Resend shows it verified, every wholesale enquiry fails.
- [ ] Hosting: the domain stays at GoDaddy (their DNS stays theirs). `www.flamingthai.co.za` is the site's address:
  - Serve it as a Cloudflare for SaaS custom hostname on our `nispero.co` zone, routed to this Worker.
  - At GoDaddy: a CNAME for `www` plus the TXT validation records Cloudflare gives, and forward the bare `flamingthai.co.za` to `https://www.flamingthai.co.za` (check that the forward works over HTTPS too).
  - Disconnect the GoDaddy Website Builder site from the domain.
- [ ] Launch day: set `workers_dev: false` (otherwise the workers.dev copy stays public), set `PUBLIC_INDEXABLE=true`, point `live` in `src/data/creator-feed.json` at `https://www.flamingthai.co.za` (the daily creator-video check reads the live site there), and submit the sitemap in Google Search Console.
- [x] Privacy notice (POPIA) at /privacy/, linked under both forms and in the footer.
- [ ] Send a real test enquiry and newsletter sign-up end to end after each of the steps above.
- [x] TikTok videos play in a normal browser (Roger, 2026-12-10); the 403 was our headless browser being blocked.
- [ ] Check that the real Turnstile widget renders with no CSP errors in the console. The test keys did, but the production widget may load different resources.
