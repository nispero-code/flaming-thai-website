import { createHash } from "node:crypto";
import creatorFeed from "./creator-feed.json";

// The creator videos on the site come from Nispero: the brand marks in the Nispero app which of
// its creators' posts go on the website, and the build reads that list from the feed link in
// `creator-feed.json`. CI checks the feed daily and rebuilds when it changed (see the workflow).

export interface TikTokVideo {
  handle: string;
  /** The number at the end of the video's URL. */
  videoId: string;
  url: string;
  /** The cover image, served by Nispero; Astro downloads and optimises it at build time. */
  cover: string;
  alt: string;
  /** Shown on the recipes page; videos without one only appear in the homepage rail. */
  recipe: { title: string; sauce: string } | null;
}

interface FeedPost {
  platform: string;
  handle: string;
  post_id: string;
  url: string;
  cover: string;
}

/** What we write about a video ourselves, by its id. A video without notes gets a generic alt text. */
const NOTES: Readonly<Record<string, { alt: string; recipe: TikTokVideo["recipe"] }>> = {
  "7684325292416011527": { alt: "Sriracha Mayo squeezed into a dip pot beside fries and glazed chicken", recipe: { title: "Fries & glazed chicken with a mayo dip", sauce: "Sriracha Mayo" } },
  "7685103588741319944": { alt: "Extra Hot Sriracha Mayo squeezed over ribs", recipe: { title: "Extra hot mayo ribs", sauce: "Extra Hot Sriracha Mayo" } },
  "7664287841639353620": { alt: "Unboxing Flaming Thai sauces, including Ginger & Soy Sweet Chilli", recipe: null },
  "7702165168880454920": { alt: "Eating a taco with a bottle of Flaming Thai on the table", recipe: { title: "Tacos night", sauce: "Flaming Thai" } },
  "7687711106936081671": { alt: "Holding up Flaming Thai Korean Gochujang", recipe: null },
  "7643072449537395986": { alt: "Drizzling Korean Gochujang over red cabbage", recipe: { title: "Gochujang red cabbage", sauce: "Korean Gochujang" } },
};

function readPosts(body: string): FeedPost[] {
  const parsed: unknown = JSON.parse(body);
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed) || !Array.isArray(parsed.posts)) {
    throw new Error("The creator feed has no `posts` list");
  }
  return parsed.posts.map((post: unknown, index: number) => {
    const fields = ["platform", "handle", "post_id", "url", "cover"] as const;
    if (typeof post !== "object" || post === null) throw new Error(`Creator feed post ${index} is not an object`);
    for (const field of fields) {
      if (typeof (post as Record<string, unknown>)[field] !== "string") {
        throw new Error(`Creator feed post ${index} has no \`${field}\``);
      }
    }
    return post as FeedPost;
  });
}

async function loadFeed(): Promise<{ version: string; videos: TikTokVideo[] }> {
  if (!creatorFeed.feed) throw new Error("src/data/creator-feed.json has no feed link");
  const response = await fetch(creatorFeed.feed);
  if (!response.ok) throw new Error(`The creator feed answered ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const videos = readPosts(new TextDecoder().decode(bytes))
    .filter((post) => post.platform === "tiktok")
    .map((post) => {
      const notes = NOTES[post.post_id];
      return {
        handle: post.handle,
        videoId: post.post_id,
        url: post.url,
        cover: new URL(post.cover, creatorFeed.feed).href,
        alt: notes?.alt ?? `A video by @${post.handle} cooking with Flaming Thai`,
        recipe: notes?.recipe ?? null,
      };
    });
  // The same hash CI takes of the feed with `sha256sum`, so it can tell whether the live site is
  // built from the feed as it is now.
  return { version: createHash("sha256").update(bytes).digest("hex"), videos };
}

const feed = await loadFeed();

export const TIKTOK_VIDEOS: readonly TikTokVideo[] = feed.videos;
export const FEED_VERSION: string = feed.version;
