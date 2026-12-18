# Flaming Thai website

The marketing site for Flaming Thai hot sauces: homepage, recipes, our story, and wholesale & contact.

- **Astro** builds a fully static site into `dist/`.
- **Cloudflare Workers** serves it. Pages and images come straight from the asset store; only `/api/*` runs code (`worker/index.ts`).
- **Forms** post to the Worker, which checks Cloudflare Turnstile, rate-limits per IP and validates every field. A wholesale enquiry is emailed through Resend (as `website@flamingthai.co.za`) with the visitor's address as Reply-To; a newsletter sign-up is stored in Cloudflare D1 (SQLite).


## Develop

Needs Node 24 and pnpm. With Nix and direnv, `direnv allow` gives you both; otherwise use the version in `.nvmrc`.

```sh
pnpm install
make sops-decrypt                 # writes .env, .dev.vars and .env.prod from their .enc copies
pnpm dev                          # Astro dev server, pages only (no /api)
pnpm preview                      # build, then run the real Worker locally with wrangler
pnpm check                        # type-check the site and the Worker
```

`pnpm preview` is the one to use for forms. Locally, wrangler doesn't send the email; it writes it to a file and prints the path. With the Turnstile test keys the spam check always passes, and only on localhost: the Worker refuses test-key results anywhere else. After a rebuild, restart `wrangler dev`, because it doesn't pick up a new `dist/` on its own.

## Secrets

All configuration lives in sops-encrypted dotenv files. The `.enc` copies are committed and the plaintext files are gitignored, the same way as in the Nispero repo:

| File | Used by |
| --- | --- |
| `.env` | Astro locally (Turnstile test site key) |
| `.dev.vars` | the Worker under `pnpm preview` (Turnstile test secret) |
| `.env.prod` | CI deploys: Cloudflare account and token, real Turnstile keys, `PUBLIC_INDEXABLE` |

To change a value, run `make sops-decrypt`, edit the plaintext file, then run `make sops-encrypt` and commit the `.enc` file. `.sops.yaml` encrypts to two age keys: the website's own key (`~/.config/flaming-thai/age-key.txt`, which CI also holds) and Roger's Nispero key. Either one can decrypt. Point `SOPS_AGE_KEY_FILE` at whichever you have.

## Where things live

| What | Where |
| --- | --- |
| Pages | `src/pages/` |
| Sauces, recipes, contact details, stockists | `src/data/` |
| Creator TikTok videos | marked for the site in the Nispero app; read from the feed in `src/data/creator-feed.json` (alt text and recipe titles in `src/data/tiktok.ts`) |
| Wholesale form choices (shared by the page and the Worker) | `src/data/wholesale.ts` |
| Form sending, Turnstile loading | `src/scripts/forms.ts` |
| Form endpoints | `worker/index.ts` |
| Who receives wholesale enquiries | `vars` in `wrangler.jsonc` |
| Secrets and deploy config | `.env.prod.enc` (see Secrets) |
| Security headers | `public/_headers` (plus the hashed CSP Astro writes into each page) |
| Card and tile colours | `src/data/tones.ts` and `.tone-*` in `src/styles/global.css` |

Colours are classes rather than `style=""` attributes because the Content Security Policy doesn't allow inline styles.

The creator videos aren't kept here. In the Nispero app, the creators' posts for Flaming Thai each have "Show" / "Leave off" for the website; the build reads the ones marked "Show" from the feed link in `src/data/creator-feed.json` and downloads their covers. CI checks the feed every morning and rebuilds only when it changed, by comparing its hash with the `/feed-version.txt` of the live site (the `live` address in the same file). To pick a change up straight away, run the workflow by hand ("Run workflow" in GitHub Actions). A video with no entry in `NOTES` in `src/data/tiktok.ts` gets a generic alt text and stays off the recipes page.

A photo still to come is a `<PhotoNeeded>` block; replace it with an `<Image>` once the photo arrives. A recipe photo goes in `src/assets/recipes/` and its import in `src/data/recipes.ts`.

## Newsletter sign-ups

They live in the D1 database `flaming-thai-website`, table `newsletter_signups` (schema in `migrations/`). To read it:

```sh
pnpm wrangler d1 execute DB --remote --command "SELECT email, signed_up_at FROM newsletter_signups ORDER BY signed_up_at"
```

or open the database in the Cloudflare dashboard (Storage & databases → D1). A schema change is a new numbered file in `migrations/`; CI applies it before each deploy, and `pnpm preview` applies it to the local copy.

## Deploy

Every push to `main` builds, type-checks and deploys through GitHub Actions (`.github/workflows/deploy.yml`). Pull requests build and check, but don't deploy.

One-time setup:

In GitHub, create a `production` environment restricted to the `main` branch. Give it one secret, `SOPS_AGE_KEY`: the full contents of `~/.config/flaming-thai/age-key.txt`. Put it on the environment, not the repository, so pull-request builds can't read it.

On each deploy, CI decrypts `.env.prod.enc`, refuses empty values or a Turnstile test key, builds, uploads `TURNSTILE_SECRET_KEY` as a Worker secret, and deploys. Pull requests build with Turnstile's public test key and never see a secret.

`PUBLIC_INDEXABLE` in `.env.prod` controls indexing: `false` sends `noindex` and a blocking `robots.txt`. It is `true` since launch.

## Hosting

Live since 2026-12-18 at https://www.flamingthai.co.za. The domain's DNS stays at GoDaddy (Malinco's account); the site runs on Cloudflare account roger@nispero.co.

- `www.flamingthai.co.za` is a Cloudflare for SaaS custom hostname on the `nispero.co` zone. Fallback origin `flamingthai-origin.nispero.co` (AAAA `100::`, proxied).
- The Worker route `www.flamingthai.co.za/*` on the `nispero.co` zone was created through the API and is **not** in `wrangler.jsonc`: the CI token has no Workers Routes permission. Don't delete it.
- `workers_dev` is off, so the workers.dev copy returns 404. "Always Use HTTPS" is on for the zone.
- At GoDaddy: `www` CNAME to `flamingthai-origin.nispero.co`, the `_cf-custom-hostname.www` TXT record (the two `_acme-challenge.www` TXT records are no longer needed: the certificate renews by HTTP validation since launch), Resend's sending records, and the bare `flamingthai.co.za` forwarded (301) to https://www. Other Flaming Thai domains forward there too.
- Google Search Console: property for www, sitemap `https://www.flamingthai.co.za/sitemap-index.xml`.
