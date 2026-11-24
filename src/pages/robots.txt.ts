import type { APIRoute } from "astro";
import { PUBLIC_INDEXABLE } from "astro:env/client";

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("astro.config `site` must be set");
  const body = PUBLIC_INDEXABLE
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${new URL("sitemap-index.xml", site)}\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
