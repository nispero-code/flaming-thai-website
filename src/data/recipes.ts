import type { ImageMetadata } from "astro";
import type { SauceName } from "./wholesale";
import type { Tone } from "./tones";
import gochujangNoodles from "../assets/recipes/gochujang-noodles.png";
import sweetChilliGingerChicken from "../assets/recipes/sweet-chilli-ginger-chicken.png";
import srirachaMayoPokeBowl from "../assets/recipes/sriracha-mayo-poke-bowl.png";
import stickyBbqBraaiWings from "../assets/recipes/sticky-bbq-braai-wings.png";
import firecrackerLoadedFries from "../assets/recipes/firecracker-loaded-fries.jpg";
import srirachaShakshuka from "../assets/recipes/sriracha-shakshuka.png";
import extraHotSrirachaPrawnBowl from "../assets/recipes/extra-hot-sriracha-prawn-bowl.png";
import prawnRicePaperRolls from "../assets/recipes/prawn-rice-paper-rolls.png";
import chickenSchnitzelSrirachaKetchup from "../assets/recipes/chicken-schnitzel-sriracha-ketchup.jpg";
import mildSrirachaSmashBurger from "../assets/recipes/mild-sriracha-smash-burger.png";

export const RECIPE_CATEGORIES = ["Breakfast", "Braai", "Burgers & mains", "Noodles & rice", "Sides & snacks"] as const;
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
  { slug: "gochujang-noodles", title: "Gochujang noodles", sauce: "Korean Gochujang", time: "20 min", category: "Noodles & rice", awesomeOn: "noodles", image: { kind: "photo", image: gochujangNoodles, alt: "Stir-fried noodles glossy with Korean Gochujang sauce" }, intro: null, serves: null, method: null, tint: "blush", sticker: null },
  { slug: "sweet-chilli-ginger-chicken", title: "Sweet chilli ginger chicken", sauce: "Ginger & Soy Sweet Chilli", time: "25 min", category: "Burgers & mains", awesomeOn: "chicken", image: { kind: "photo", image: sweetChilliGingerChicken, alt: "Sweet chilli ginger chicken in a white bowl with a red chilli" }, intro: null, serves: null, method: null, tint: "peach", sticker: null },
  { slug: "sriracha-mayo-poke-bowl", title: "Sriracha mayo poke-style bowl", sauce: "Sriracha Mayo", time: "25 min + the chicken", category: "Noodles & rice", awesomeOn: "bowls", image: { kind: "photo", image: srirachaMayoPokeBowl, alt: "Poke-style bowl of rice, edamame, cucumber, radish and seaweed with a scoop of Sriracha Mayo" }, intro: null, serves: null, method: null, tint: "lilac", sticker: null },
  { slug: "sticky-bbq-braai-wings", title: "Sticky BBQ braai wings", sauce: "Asian Sticky BBQ", time: "35 min", category: "Braai", awesomeOn: "wings", image: { kind: "photo", image: stickyBbqBraaiWings, alt: "Glazed braai wings topped with sliced onion" }, intro: null, serves: null, method: null, tint: "butter", sticker: "Braai day" },
  { slug: "firecracker-loaded-fries", title: "Firecracker loaded fries", sauce: "Extra Hot Sriracha Mayo", time: "35 min", category: "Sides & snacks", awesomeOn: "fries", image: { kind: "photo", image: firecrackerLoadedFries, alt: "Loaded fries with mince, jalapeños and Extra Hot Sriracha Mayo" }, intro: null, serves: null, method: null, tint: "sand", sticker: "Party food" },
  { slug: "sriracha-shakshuka", title: "Sriracha shakshuka", sauce: "Sriracha", time: "30 min", category: "Breakfast", awesomeOn: "eggs", image: { kind: "photo", image: srirachaShakshuka, alt: "Shakshuka in a pan with eggs baked in a Sriracha tomato sauce" }, intro: null, serves: null, method: null, tint: "blush", sticker: null },
  { slug: "extra-hot-sriracha-fire-prawn-bowl", title: "Extra hot sriracha fire prawn bowl", sauce: "Extra Hot Sriracha", time: "20 min", category: "Noodles & rice", awesomeOn: "prawns", image: { kind: "photo", image: extraHotSrirachaPrawnBowl, alt: "Rice bowl topped with Extra Hot Sriracha prawns and fresh herbs" }, intro: null, serves: null, method: null, tint: "rose", sticker: null },
  { slug: "prawn-rice-paper-rolls", title: "Prawn rice paper rolls with sweet chilli dip", sauce: "Sweet Chilli", time: "30 min", category: "Sides & snacks", awesomeOn: "rolls", image: { kind: "photo", image: prawnRicePaperRolls, alt: "Prawn rice paper rolls on a dark plate with lettuce and mint" }, intro: null, serves: null, method: null, tint: "apricot-light", sticker: null },
  { slug: "chicken-schnitzel-sriracha-ketchup", title: "Chicken schnitzel with chips and sriracha ketchup", sauce: "Sriracha Ketchup", time: "45 min", category: "Burgers & mains", awesomeOn: "schnitzel", image: { kind: "photo", image: chickenSchnitzelSrirachaKetchup, alt: "Chicken schnitzel with chips, salad, lemon and Sriracha Ketchup" }, intro: null, serves: null, method: null, tint: "peach", sticker: null },
  { slug: "mild-sriracha-smash-burger", title: "Mild sriracha smash burger", sauce: "Mild Sriracha", time: "25 min", category: "Burgers & mains", awesomeOn: "burgers", image: { kind: "photo", image: mildSrirachaSmashBurger, alt: "Smash burger on a wooden board with tomato and pickles" }, intro: null, serves: null, method: null, tint: "sand", sticker: null },
];

export function categoryId(category: RecipeCategory): string {
  return category.toLowerCase().replace(/&/g, "and").replace(/[^a-z]+/g, "-");
}

export function recipeHref(recipe: Recipe): string {
  return `/recipes/${recipe.slug}/`;
}
