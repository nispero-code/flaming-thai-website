import type { ImageMetadata } from "astro";
import type { SauceName } from "./wholesale";
import type { Tone } from "./tones";
import gochujangStickyRibs from "../assets/recipes/gochujang-sticky-ribs.jpg";

export const RECIPE_CATEGORIES = ["Breakfast", "Braai", "Burgers & pizza", "Noodles & rice", "Sides & snacks"] as const;
export type RecipeCategory = (typeof RECIPE_CATEGORIES)[number];

export interface IngredientGroup {
  group: string;
  items: readonly string[];
}

export interface RecipeStep {
  head: string;
  text: string;
}

/** A recipe either has its photo, or a brief for the photo still to be shot. */
export type RecipeImage = { kind: "photo"; image: ImageMetadata; alt: string } | { kind: "needed"; brief: string };

export interface Recipe {
  slug: string;
  title: string;
  sauce: SauceName;
  time: string;
  category: RecipeCategory;
  /** The word the homepage's "Awesome on ___" shuffle shows for this recipe. */
  awesomeOn: string;
  image: RecipeImage;
  intro: string | null;
  serves: number | null;
  /** Ingredients and method come together; null until Flaming Thai supplies the recipe (TODO.md). */
  method: { ingredients: readonly IngredientGroup[]; steps: readonly RecipeStep[] } | null;
  tint: Tone;
  sticker: string | null;
}

export const RECIPES: readonly Recipe[] = [
  { slug: "gochujang-sticky-ribs", title: "Gochujang sticky ribs", sauce: "Korean Gochujang", time: "1 hr 30", category: "Braai", awesomeOn: "ribs", image: { kind: "photo", image: gochujangStickyRibs, alt: "Flaming Thai Korean Gochujang beside a dish of gochujang on a red background" }, intro: null, serves: null, method: null, tint: "blush", sticker: null },
  { slug: "sriracha-scrambled-eggs", title: "Sriracha scrambled eggs", sauce: "Sriracha", time: "10 min", category: "Breakfast", awesomeOn: "eggs", image: { kind: "needed", brief: "Overhead: soft scrambled eggs on toast on a speckled plate, a zig-zag of Sriracha across the top, green-cap bottle lying in frame bottom right. Window light, warm, slightly hard shadows. Square crop." }, intro: null, serves: null, method: null, tint: "peach", sticker: null },
  { slug: "sticky-bbq-braai-wings", title: "Sticky BBQ braai wings", sauce: "Asian Sticky BBQ", time: "45 min", category: "Braai", awesomeOn: "wings", image: { kind: "needed", brief: "Close crop: glazed chicken wings on a braai grid, glaze catching the light, Asian Sticky BBQ bottle standing out of focus behind. Late-afternoon outdoor light. Square crop." }, intro: null, serves: null, method: null, tint: "lilac", sticker: "Braai day" },
  { slug: "sweet-chilli-pizza", title: "Sweet chilli pizza", sauce: "Ginger & Soy Sweet Chilli", time: "25 min", category: "Burgers & pizza", awesomeOn: "pizza", image: { kind: "needed", brief: "A slice being pulled from a pizza drizzled with Ginger & Soy Sweet Chilli, cheese stretching, bottle on the board. Direct on-camera flash, high contrast. Square crop." }, intro: null, serves: null, method: null, tint: "butter", sticker: null },
  { slug: "spicy-mayo-smash-burger", title: "Spicy mayo smash burger", sauce: "Sriracha Mayo", time: "20 min", category: "Burgers & pizza", awesomeOn: "burgers", image: { kind: "needed", brief: "Smash burger cut in half with Sriracha Mayo dripping, held over a paper-lined tray, bottle beside it. Direct flash, close crop. Square crop." }, intro: null, serves: null, method: null, tint: "sand", sticker: null },
  { slug: "gochujang-rice-bowl", title: "Gochujang rice bowl", sauce: "Korean Gochujang", time: "20 min", category: "Noodles & rice", awesomeOn: "rice", image: { kind: "needed", brief: "Three-quarter angle: rice bowl with a fried egg, greens and a swirl of Gochujang, chopsticks resting on the rim, bottle behind. Soft daylight, dark table. Square crop." }, intro: null, serves: null, method: null, tint: "blush", sticker: null },
  { slug: "extra-hot-sesame-noodles", title: "Extra hot sesame noodles", sauce: "Extra Hot Sriracha", time: "15 min", category: "Noodles & rice", awesomeOn: "noodles", image: { kind: "needed", brief: "Noodles lifted from the bowl with chopsticks, glossy with Extra Hot Sriracha and sesame seeds, bottle in the background. Direct flash, close crop. Square crop." }, intro: null, serves: null, method: null, tint: "rose", sticker: null },
  { slug: "firecracker-fries", title: "Firecracker fries", sauce: "Extra Hot Sriracha Mayo", time: "30 min", category: "Sides & snacks", awesomeOn: "fries", image: { kind: "needed", brief: "Overhead: a paper tray of fries loaded with Extra Hot Sriracha Mayo and spring onion, hands reaching in, bottle on the table. Direct flash. Square crop." }, intro: null, serves: null, method: null, tint: "apricot-light", sticker: "Party food" },
];

export function categoryId(category: RecipeCategory): string {
  return category.toLowerCase().replace(/&/g, "and").replace(/[^a-z]+/g, "-");
}

export function recipeHref(recipe: Recipe): string {
  return `/recipes/${recipe.slug}/`;
}
