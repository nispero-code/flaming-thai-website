import type { APIRoute } from "astro";
import { FEED_VERSION } from "../data/tiktok";

// Which creator feed this build was made from. CI compares it with the feed's current hash every
// day and rebuilds only when they differ.
export const GET: APIRoute = () =>
  new Response(`${FEED_VERSION}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
