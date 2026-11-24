# Before launch

What we still need, split by who has to act. Tick items off as they land.

## From Flaming Thai / Malinco Foods

### Forms and email (blocking: the forms can't go live without these)

- [ ] **Who gets wholesale enquiries?** The form currently sends to `dom@malincofoods.co.za` (the address on the design). Confirm, or give the address(es). More than one is fine.
- [ ] **Who gets newsletter sign-ups, and do you use a mailing tool?** Right now each sign-up is emailed to `info@malincofoods.co.za` as a placeholder. If you use Mailchimp, Klaviyo or similar, tell us which and we'll add people to the list directly instead.
- [ ] **`info@flamingthai.co.za` can't receive mail today.** The domain has no mail (MX) records, so anything sent to the "General enquiries" address on the contact page bounces. Tell us where that address should be delivered (e.g. forward to an existing Malinco mailbox), or which address to show instead.
- [ ] **OK to send from `website@flamingthai.co.za`?** The form emails need a sender on your domain. Once the domain is on Cloudflare we'll add its sending records (SPF/DKIM via Cloudflare Email Service), which don't affect any other email.
- [ ] **Each recipient clicks one verification link.** Form mail is free because it only goes to addresses verified in our Cloudflare account. When the recipients are final, Cloudflare emails each of them a "verify this address" link to click once.

### Domain

- [ ] **OK to move `flamingthai.co.za` DNS to Cloudflare?** The current site is GoDaddy Website Builder and the DNS sits at GoDaddy. Hosting on Cloudflare needs the domain's nameservers pointed at Cloudflare. There's nothing else on the domain today (no email records), so the move is low-risk. Once it's done, the GoDaddy site stops being served.
- [ ] **Cancel the GoDaddy Website Builder plan** after launch (their side, so they stop paying for it).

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
- [ ] **Newsletter consent:** anyone can type someone else's address into the sign-up. Before an address goes on the mailing list, it needs a confirmation email (double opt-in), which a mailing tool does for you. Until then, nobody should be added to a list straight from these emails.

## From the designer

- [ ] **Gold on red fails contrast for small text** (4.1:1; WCAG AA needs 4.5:1). This affects the footer headings, the mobile "Menu" button, the "Sign up" button, the hero tagline on phones and the email link on /contact/. Cream on the Mild Sriracha green is 4.1:1 too. Large headings are fine. Options: a slightly lighter gold for small text, or bigger or bolder text where it's used.

## On our side

- [x] Cloudflare account: roger@nispero.co's account, workers.dev subdomain `nispero-co`, Turnstile widget for the preview host and both production hostnames (keys in `.env.prod.enc`).
- [ ] Cloudflare API token for CI (*Workers Scripts: Edit* on this account only) into `CLOUDFLARE_API_TOKEN` in `.env.prod`.
- [ ] GitHub: a `production` environment limited to `main` with the secret `SOPS_AGE_KEY`.
- [ ] Onboard `flamingthai.co.za` to Cloudflare Email Service (needs the DNS move), then add the recipients as verified destination addresses and send a test enquiry. Recipients live in two places in `wrangler.jsonc` (`vars` and `send_email.allowed_destination_addresses`); keep them in step.
- [ ] Launch day: add `routes: [{ "pattern": "flamingthai.co.za", "custom_domain": true }]` to `wrangler.jsonc` plus a www → apex redirect rule, set `workers_dev: false` (otherwise the workers.dev copy stays public), set `PUBLIC_INDEXABLE=true`, and submit the sitemap in Google Search Console.
- [ ] Write the privacy page (POPIA) and link it under both forms, once Flaming Thai has answered the privacy questions above.
- [ ] Send a real test enquiry and newsletter sign-up end to end after each of the steps above.
- [ ] In a normal browser, check that a TikTok video plays when its card is clicked. From our headless test browser TikTok's player answered 403 (`player_sdk_error 1004`), which is probably bot blocking but isn't confirmed.
- [ ] Check that the real Turnstile widget renders with no CSP errors in the console. The test keys did, but the production widget may load different resources.
