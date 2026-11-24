import type { ImageMetadata } from "astro";
import pleasureDip from "../assets/tiktok/pleasure-dip.jpg";
import bukekaRibs from "../assets/tiktok/bukeka-ribs.jpg";
import temiecashBox from "../assets/tiktok/temiecash-box.jpg";
import gaylin from "../assets/tiktok/gaylin.jpg";
import bukekaGochujang from "../assets/tiktok/bukeka-gochujang.jpg";
import bukekaCabbage from "../assets/tiktok/bukeka-cabbage.jpg";

export interface TikTokVideo {
  handle: string;
  /** The number at the end of the video's URL. */
  videoId: string;
  cover: ImageMetadata;
  alt: string;
  /** Shown on the recipes page; videos without one only appear in the homepage rail. */
  recipe: { title: string; sauce: string } | null;
}

export function tiktokUrl(video: TikTokVideo): string {
  return `https://www.tiktok.com/@${video.handle}/video/${video.videoId}`;
}

export const TIKTOK_VIDEOS: readonly TikTokVideo[] = [
  { handle: "pleasure_98", videoId: "7684325292416011527", cover: pleasureDip, alt: "Sriracha Mayo squeezed into a dip pot beside fries and glazed chicken", recipe: { title: "Fries & glazed chicken with a mayo dip", sauce: "Sriracha Mayo" } },
  { handle: "bukeka_mazibuko", videoId: "7685103588741319944", cover: bukekaRibs, alt: "Extra Hot Sriracha Mayo squeezed over ribs", recipe: { title: "Extra hot mayo ribs", sauce: "Extra Hot Sriracha Mayo" } },
  { handle: "temiecash_", videoId: "7664287841639353620", cover: temiecashBox, alt: "Unboxing Flaming Thai sauces, including Ginger & Soy Sweet Chilli", recipe: null },
  { handle: "cookingwith_gaylin", videoId: "7702165168880454920", cover: gaylin, alt: "Eating a taco with a bottle of Flaming Thai on the table", recipe: { title: "Tacos night", sauce: "Flaming Thai" } },
  { handle: "bukeka_mazibuko", videoId: "7687711106936081671", cover: bukekaGochujang, alt: "Holding up Flaming Thai Korean Gochujang", recipe: null },
  { handle: "bukeka_mazibuko", videoId: "7643072449537395986", cover: bukekaCabbage, alt: "Drizzling Korean Gochujang over red cabbage", recipe: { title: "Gochujang red cabbage", sauce: "Korean Gochujang" } },
];
