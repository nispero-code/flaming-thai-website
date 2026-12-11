// @ts-check
import { defineConfig, envField } from "astro/config";
import sitemap from "@astrojs/sitemap";
import creatorFeed from "./src/data/creator-feed.json" with { type: "json" };

// The production domain. Canonical URLs, the sitemap and social cards are built from it,
// so they stay correct while the site is previewed on workers.dev before launch.
const SITE = "https://www.flamingthai.co.za";

export default defineConfig({
  site: SITE,
  trailingSlash: "always",
  output: "static",
  // Inline all CSS: the pages are small, and a separate stylesheet blocks the first paint.
  build: { format: "directory", inlineStylesheets: "always" },
  integrations: [sitemap()],
  // Creator video covers come from the creator feed's host; Astro downloads and optimises them at
  // build time, so the pages still only load images from this site.
  image: { responsiveStyles: true, domains: creatorFeed.feed ? [new URL(creatorFeed.feed).hostname] : [] },
  // Emit every asset as a file: the CSP has no `data:` for fonts, and files cache across pages.
  vite: { build: { assetsInlineLimit: 0 } },
  env: {
    schema: {
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: "client", access: "public" }),
      // Until launch the site must stay out of search engines (it is served from workers.dev).
      PUBLIC_INDEXABLE: envField.boolean({ context: "client", access: "public", default: false }),
    },
  },
  security: {
    csp: {
      algorithm: "SHA-256",
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "frame-src https://www.tiktok.com https://challenges.cloudflare.com",
        "object-src 'none'",
      ],
      // 'inline-speculation-rules' lets the prerender rules in Base.astro run without loosening script-src.
      scriptDirective: { resources: ["'self'", "'inline-speculation-rules'", "https://challenges.cloudflare.com"] },
    },
  },
});
