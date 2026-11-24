import type { ImageMetadata } from "astro";
import type { SauceName } from "./wholesale";
import type { Tone } from "./tones";
import asianStickyBbq from "../assets/bottles/asian-sticky-bbq.png";
import extraHotSrirachaMayo from "../assets/bottles/extra-hot-sriracha-mayo.png";
import extraHotSriracha from "../assets/bottles/extra-hot-sriracha.png";
import gingerSoySweetChilli from "../assets/bottles/ginger-soy-sweet-chilli.png";
import koreanGochujang from "../assets/bottles/korean-gochujang.png";
import mildSriracha from "../assets/bottles/mild-sriracha.png";
import srirachaKetchup from "../assets/bottles/sriracha-ketchup.png";
import srirachaMayo from "../assets/bottles/sriracha-mayo.png";
import sriracha from "../assets/bottles/sriracha.png";
import sweetChilli from "../assets/bottles/sweet-chilli.png";
import packshotsAsianStickyBbq from "../assets/packshots/asian-sticky-bbq.jpg";
import packshotsExtraHotSrirachaMayo from "../assets/packshots/extra-hot-sriracha-mayo.jpg";
import packshotsExtraHotSriracha from "../assets/packshots/extra-hot-sriracha.jpg";
import packshotsGingerSoySweetChilli from "../assets/packshots/ginger-soy-sweet-chilli.jpg";
import packshotsKoreanGochujang from "../assets/packshots/korean-gochujang.jpg";
import packshotsMildSriracha from "../assets/packshots/mild-sriracha.jpg";
import packshotsSrirachaKetchup from "../assets/packshots/sriracha-ketchup.jpg";
import packshotsSrirachaMayo from "../assets/packshots/sriracha-mayo.jpg";
import packshotsSriracha from "../assets/packshots/sriracha.jpg";
import packshotsSweetChilli from "../assets/packshots/sweet-chilli.jpg";
import pdpAsianStickyBbq from "../assets/pdp/asian-sticky-bbq.jpg";
import pdpExtraHotSrirachaMayo from "../assets/pdp/extra-hot-sriracha-mayo.jpg";
import pdpExtraHotSriracha from "../assets/pdp/extra-hot-sriracha.jpg";
import pdpGingerSoySweetChilli from "../assets/pdp/ginger-soy-sweet-chilli.jpg";
import pdpKoreanGochujang from "../assets/pdp/korean-gochujang.jpg";
import pdpMildSriracha from "../assets/pdp/mild-sriracha.jpg";
import pdpSrirachaMayo from "../assets/pdp/sriracha-mayo.jpg";
import pdpSriracha from "../assets/pdp/sriracha.jpg";
import pdpSweetChilli from "../assets/pdp/sweet-chilli.jpg";
import photoGochujangYellow from "../assets/photos/gochujang-yellow.jpg";
import photoHeroSrirachaPortrait from "../assets/photos/hero-sriracha-portrait.jpg";
import photoIrlExtraHotMayoFaded from "../assets/photos/irl-extra-hot-mayo-faded.jpg";
import photoIrlSrirachaKetchup from "../assets/photos/irl-sriracha-ketchup.jpg";
import photoIrlSrirachaMayo from "../assets/photos/irl-sriracha-mayo.jpg";
import photoLifeSriracha from "../assets/photos/life-sriracha.jpg";
import photoSrirachaFourBottles from "../assets/photos/sriracha-four-bottles.jpg";

// Product copy (descriptions, ingredients, allergens, sizes, claims) comes from the label artwork and
// flamingthai.com, carried over from the previous site. Card colours, the "On …" line and the
// Checkers exclusives follow the Paper design.

export interface SaucePhoto {
  image: ImageMetadata;
  alt: string;
  /** A packshot is the bottle on white; it's shown contained rather than cropped. */
  kind: "photo" | "packshot";
}

export interface Sauce {
  slug: string;
  name: SauceName;
  /** The full product name from the label. */
  title: string;
  tryOn: string | null;
  bottle: ImageMetadata;
  card: { tone: Tone; ink: "light" | "dark" };
  checkersExclusive: boolean;
  isNew: boolean;
  description: string;
  sizes: readonly string[];
  heat: string | null;
  claims: readonly string[];
  uses: readonly string[];
  usesNote: string | null;
  ingredients: string;
  allergens: string;
  photos: readonly SaucePhoto[];
}

export const STORAGE = "Store in a cool, dry place. Once opened refrigerate and use within 4 weeks.";

export const SAUCES: readonly Sauce[] = [
  {
    slug: "sriracha",
    name: "Sriracha",
    title: "Sriracha Hot Sauce",
    tryOn: "On eggs, noodles, everything",
    bottle: sriracha,
    card: { tone: "brick", ink: "light" },
    checkersExclusive: false,
    isNew: false,
    description: "Crafted from sun-ripened red chillies and fresh garlic, our Sriracha sauce delivers a tasty and satisfying kick to a wide range of dishes and goes great with pizza, noodles, fried eggs, burgers, stir-fries, and more.",
    sizes: ["450 ml", "200 ml"],
    heat: null,
    claims: ["Vegan-friendly", "No added MSG", "No artificial colourants, flavourants or sweeteners"],
    uses: ["Fried eggs", "Pizza", "Noodles", "Burgers"],
    usesNote: "Also stir-fries. And pretty much everything else.",
    ingredients: "Chilli mash (red jalapeno chilli, water, vinegar, reconstituted dried garlic, salt), sugar, water, modified corn starch, acidity regulator, xanthan gum, preservatives (potassium sorbate, sodium benzoate), spice extract.",
    allergens: "Made in a facility that also handles soya, gluten (wheat), tree nuts and cow’s milk.",
    photos: [
      { image: photoLifeSriracha, alt: "A chef squeezing Flaming Thai Sriracha onto toasted burger buns on a restaurant pass", kind: "photo" },
      { image: pdpSriracha, alt: "Flaming Thai Sriracha Hot Sauce on a red background with dried chillies", kind: "photo" },
      { image: packshotsSriracha, alt: "Flaming Thai Sriracha, 450 ml bottle", kind: "packshot" },
      { image: photoHeroSrirachaPortrait, alt: "Woman holding up a bottle of Flaming Thai Sriracha Hot Sauce", kind: "photo" },
      { image: photoSrirachaFourBottles, alt: "Four bottles of Flaming Thai Sriracha on a white background", kind: "photo" },
    ],
  },
  {
    slug: "extra-hot-sriracha",
    name: "Extra Hot Sriracha",
    title: "Extra Hot Sriracha Sauce",
    tryOn: "On anything brave",
    bottle: extraHotSriracha,
    card: { tone: "oxblood", ink: "light" },
    checkersExclusive: true,
    isNew: true,
    description: "Our Extra Hot Sriracha Sauce is made authentically from sun ripened chillies. Perfect for noodles, pizzas, burgers or stir-frys. Handmade in small batches for a delicious and truly authentic Asian flavour. Our sauce is AWESOME ON EVERYTHING®",
    sizes: ["450 ml", "200 ml"],
    heat: "Extra hot",
    claims: ["Vegan-friendly", "No added MSG", "No artificial colourants, flavourants or sweeteners"],
    uses: ["Fried eggs", "Pizza", "Noodles", "Burgers"],
    usesNote: "Also stir-fries — if you can handle it.",
    ingredients: "Chilli mash (red jalapeno chilli, water, vinegar, reconstituted dried garlic, salt), sugar, water, modified corn starch, acidity regulator, xanthan gum, spice extract, preservatives (potassium sorbate, sodium benzoate).",
    allergens: "Made in a facility that also handles soya, gluten (wheat), tree nuts and cow’s milk.",
    photos: [
      { image: pdpExtraHotSriracha, alt: "Flaming Thai Extra Hot Sriracha on a red background with dried chillies", kind: "photo" },
      { image: packshotsExtraHotSriracha, alt: "Flaming Thai Extra Hot Sriracha, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "mild-sriracha",
    name: "Mild Sriracha",
    title: "Mild Sriracha Sauce",
    tryOn: "On noodles, pizzas, burgers",
    bottle: mildSriracha,
    card: { tone: "green", ink: "light" },
    checkersExclusive: true,
    isNew: false,
    description: "Our Mild Sriracha Sauce is made authentically from green sun ripened chillies. Perfect for noodles, pizzas, burgers or stir-frys. Handmade in small batches for a delicious and truly authentic Asian flavour. Our sauce is AWESOME ON EVERYTHING®",
    sizes: ["450 ml"],
    heat: "Mild",
    claims: ["Vegan-friendly", "No added MSG"],
    uses: ["Noodles", "Pizzas", "Burgers", "Stir-frys"],
    usesNote: null,
    ingredients: "Chilli mash (green jalapeno chilli, water, vinegar, reconstituted dried garlic, salt), sugar, water, modified corn starch, acidity regulator, xanthan gum, colourant (chlorophyll oil, sunflower oil), preservatives (sodium benzoate, potassium sorbate).",
    allergens: "Made in a facility that also handles soya, gluten (wheat), tree nuts and cow’s milk.",
    photos: [
      { image: pdpMildSriracha, alt: "Flaming Thai Mild Sriracha on a yellow background with dried chillies", kind: "photo" },
      { image: packshotsMildSriracha, alt: "Flaming Thai Mild Sriracha, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "sriracha-mayo",
    name: "Sriracha Mayo",
    title: "Sriracha Hot Mayo Style Sauce",
    tryOn: "On burgers, fries, sushi",
    bottle: srirachaMayo,
    card: { tone: "apricot", ink: "dark" },
    checkersExclusive: false,
    isNew: false,
    description: "Made with our signature Sriracha sauce, our sriracha mayo-style sauce adds a mouthwatering kick to burgers, tacos, avocado toast, wraps, and more. It’s also a fantastic dipping sauce.",
    sizes: ["450 ml", "200 ml"],
    heat: "Medium",
    claims: ["Vegan-friendly", "No added MSG", "No artificial colourants, flavourants or sweeteners"],
    uses: ["Burgers", "Tacos", "Avo toast", "Dipping"],
    usesNote: "Also wraps. And, honestly, most things.",
    ingredients: "Mayonnaise (35%) (vegetable oil (52% min), canola seed, antioxidant: TBHQ, water, vinegar, sugar, stabilisers, salt, preservatives (potassium sorbate, sodium benzoate), flavouring, antioxidant: EDTA), water, chilli mash (red jalapeno chilli, water, vinegar, reconstituted dried garlic, salt), sugar, modified corn starch, acidity regulator, xanthan gum, preservatives (potassium sorbate, sodium benzoate).",
    allergens: "Made in a facility that also handles soya, gluten (wheat), tree nuts and cow’s milk.",
    photos: [
      { image: photoIrlSrirachaMayo, alt: "A fry dragged through a smear of Flaming Thai Sriracha Mayo, bottle on the table", kind: "photo" },
      { image: pdpSrirachaMayo, alt: "Flaming Thai Sriracha Hot Mayo Style on an orange background with chillies and lime", kind: "photo" },
      { image: packshotsSrirachaMayo, alt: "Flaming Thai Sriracha Mayo, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "extra-hot-sriracha-mayo",
    name: "Extra Hot Sriracha Mayo",
    title: "Extra Hot Sriracha Mayo",
    tryOn: "On toasties and wraps",
    bottle: extraHotSrirachaMayo,
    card: { tone: "orange", ink: "dark" },
    checkersExclusive: true,
    isNew: true,
    description: "Made with our signature Sriracha sauce, our extra hot sriracha mayo adds a mouthwatering kick to burgers, tacos, avocado toast, wraps, and more. It’s also a fantastic dipping sauce.",
    sizes: ["450 ml", "200 ml"],
    heat: "Extra hot",
    claims: ["Vegan-friendly", "No added MSG", "No artificial colourants, flavourants or sweeteners"],
    uses: ["Burgers", "Tacos", "Avo toast", "Dipping"],
    usesNote: "Also wraps. Bring water.",
    ingredients: "Mayonnaise (35%) (vegetable oil (52% min), canola seed, antioxidant: TBHQ, water, vinegar, sugar, stabilisers, salt, preservatives, potassium sorbate, sodium benzoate, flavouring, antioxidant: EDTA), water, chilli mash (red jalapeno chilli, water, vinegar, reconstituted dried garlic, salt), sugar, modified corn starch, spice extract, acidity regulator, xanthan gum, preservatives (potassium sorbate, sodium benzoate).",
    allergens: "Made in a facility that also handles soya, gluten (wheat), tree nuts and cow’s milk.",
    photos: [
      { image: photoIrlExtraHotMayoFaded, alt: "A hand dipping fried chicken into a pot of Extra Hot Sriracha Mayo at a bar table", kind: "photo" },
      { image: pdpExtraHotSrirachaMayo, alt: "Flaming Thai Extra Hot Sriracha Mayo on an orange background with chillies and lime", kind: "photo" },
      { image: packshotsExtraHotSrirachaMayo, alt: "Flaming Thai Extra Hot Sriracha Mayo, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "sriracha-ketchup",
    name: "Sriracha Ketchup",
    title: "Sriracha Ketchup",
    tryOn: null,
    bottle: srirachaKetchup,
    card: { tone: "mustard", ink: "dark" },
    checkersExclusive: true,
    isNew: false,
    description: "A bold fusion of classic ketchup and fiery Sriracha sauce. This unique condiment is perfect for those who crave the familiar, tangy sweetness of ketchup but with an extra kick of heat and flavor. Every bite becomes an adventure as the rich, savory flavors meld with a spicy zing that will leave you craving more. Discover a new favorite and spice up your everyday dishes with this irresistible blend! Our sauce is AWESOME ON EVERYTHING®",
    sizes: ["450 ml"],
    heat: null,
    claims: ["Vegan-friendly", "No added MSG"],
    uses: [],
    usesNote: null,
    ingredients: "Water, chilli mash (red jalapeno chilli, water, vinegar, reconstituted dried garlic, salt), sugar, tomato paste, vinegar, modified corn starch, reconstituted dried garlic, salt, acidity regulator, xanthan gum, mustard powder, spice, preservatives (sodium benzoate, potassium sorbate), spice extract.",
    allergens: "Made in a facility that also handles soya, gluten (wheat), tree nuts and cow’s milk.",
    photos: [
      { image: photoIrlSrirachaKetchup, alt: "Hands holding a burger at a table with fries and a bottle of Flaming Thai Sriracha Ketchup", kind: "photo" },
      { image: packshotsSrirachaKetchup, alt: "Flaming Thai Sriracha Ketchup, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "korean-gochujang",
    name: "Korean Gochujang",
    title: "Korean Gochujang Sauce",
    tryOn: "On greens and rice bowls",
    bottle: koreanGochujang,
    card: { tone: "red", ink: "light" },
    checkersExclusive: false,
    isNew: true,
    description: "Crafted with genuine Korean ingredients, this sweet and spicy sauce boasts a delicious umami taste. Perfect as a basting sauce for sticky ribs and chicken wings, and also as a dipping sauce for spring rolls and dim sum.",
    sizes: ["450 ml"],
    heat: null,
    claims: ["Vegan-friendly", "No added MSG", "No artificial colourants, flavourants or sweeteners"],
    uses: ["Sticky ribs", "Chicken wings", "Spring rolls", "Dim sum"],
    usesNote: "Baste with it. Dip in it.",
    ingredients: "Water, sugar, soy sauce (water, soybeans, salt, wheat flour, sugar), vinegar, vegetable oil (canola seed, antioxidant; TBHQ), modified corn starch, salt, reconstituted dried garlic, sesame oil, dried bell peppers, spice, miso paste (soybeans, rice, salt), xanthan gum, preservatives (sodium benzoate, potassium sorbate), spice extract.",
    allergens: "Contains soya and gluten (wheat). Made in a facility that also handles tree nuts and cow’s milk.",
    photos: [
      { image: photoGochujangYellow, alt: "Hand lifting a bottle of Korean Gochujang from a crate on a yellow background", kind: "photo" },
      { image: pdpKoreanGochujang, alt: "Flaming Thai Korean Gochujang on a red background with a dish of sauce", kind: "photo" },
      { image: packshotsKoreanGochujang, alt: "Flaming Thai Korean Gochujang, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "asian-sticky-bbq",
    name: "Asian Sticky BBQ",
    title: "Asian Sticky BBQ Sauce",
    tryOn: "On wings, ribs, the braai",
    bottle: asianStickyBbq,
    card: { tone: "pink", ink: "dark" },
    checkersExclusive: false,
    isNew: false,
    description: "A Korean inspired fragrant and spicy BBQ sauce made using authentic Hoisin sauce, ginger, garlic and sesame seeds. Great with noodles, ribs, wraps, burgers, stir-frys and more.",
    sizes: ["450 ml"],
    heat: null,
    claims: ["Vegan-friendly", "No added MSG", "No artificial colourants, flavourants or sweeteners"],
    uses: ["Ribs", "Noodles", "Burgers", "Wraps"],
    usesNote: "Also stir-fries. And the braai, obviously.",
    ingredients: "Water, sugar, soy sauce (water, soybeans, salt, wheat flour, sugar), molasses, vinegar, vegetable oil (canola seed, antioxidant; TBHQ), reconstituted dried garlic, salt, apricot puree, modified corn starch, sesame seeds, miso paste (soybeans, rice, salt), spices, colourant (caramel), xanthan gum, preservatives (potassium sorbate, sodium benzoate), spice extract.",
    allergens: "Contains soya and gluten (wheat). Made in a facility that also handles tree nuts and cow’s milk.",
    photos: [
      { image: pdpAsianStickyBbq, alt: "Flaming Thai Asian Sticky BBQ on a pink background with spring onions and a dish of sauce", kind: "photo" },
      { image: packshotsAsianStickyBbq, alt: "Flaming Thai Asian Sticky BBQ, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "sweet-chilli",
    name: "Sweet Chilli",
    title: "Sweet Chilli Sauce",
    tryOn: "On spring rolls, satays, dim sum",
    bottle: sweetChilli,
    card: { tone: "blue", ink: "dark" },
    checkersExclusive: true,
    isNew: false,
    description: "Our Sweet Chilli Sauce is made using sun ripened red jalapeno chillis. It is perfect as a dipping sauce for spring rolls, satays and dim sum, add to stir-fry’s and fried rice or use as a basting sauce for sticky ribs and chicken wings. Handmade in small batches for a delicious and truly authentic Asian flavour. Our sauce is AWESOME ON EVERYTHING®",
    sizes: ["450 ml"],
    heat: null,
    claims: ["Vegan-friendly", "No added MSG"],
    uses: ["Spring rolls", "Satays", "Dim sum", "Sticky ribs"],
    usesNote: "Also stir-fries and fried rice.",
    ingredients: "Sugar, water, chilli mash (red jalapeno chilli, water, vinegar, reconstituted dried garlic, salt), vinegar, reconstituted dried garlic, modified corn starch, salt, xanthan gum, preservatives (sodium benzoate, potassium sorbate).",
    allergens: "Made in a facility that also handles soya, gluten (wheat), tree nuts and cow’s milk.",
    photos: [
      { image: pdpSweetChilli, alt: "Flaming Thai Sweet Chilli on a blue background with red chillies and lime", kind: "photo" },
      { image: packshotsSweetChilli, alt: "Flaming Thai Sweet Chilli, 450 ml bottle", kind: "packshot" },
    ],
  },
  {
    slug: "ginger-soy-sweet-chilli",
    name: "Ginger & Soy Sweet Chilli",
    title: "Ginger & Soy Sweet Chilli",
    tryOn: "On pizza (trust us)",
    bottle: gingerSoySweetChilli,
    card: { tone: "olive", ink: "dark" },
    checkersExclusive: false,
    isNew: true,
    description: "This innovative twist on traditional sweet chilli combines authentic Thai ingredients such as ginger, soy sauce, and coriander to create a delicious dipping sauce that perfectly complements spring rolls and dim sum.",
    sizes: ["450 ml"],
    heat: null,
    claims: ["Vegan-friendly", "No added MSG", "No artificial colourants, flavourants or sweeteners"],
    uses: ["Spring rolls", "Dim sum", "Dipping"],
    usesNote: null,
    ingredients: "Water, sugar, vinegar, salt, reconstituted dried garlic, modified corn starch, soy sauce (1%) (water, soybeans, salt, wheat flour, sugar), chilli flakes (1%), xanthan gum, acidity regulator, preservatives (potassium sorbate, sodium benzoate), herbs, ginger extract (0.02%), spice extract.",
    allergens: "Contains soya and gluten (wheat). Made in a facility that also handles tree nuts and cow’s milk.",
    photos: [
      { image: pdpGingerSoySweetChilli, alt: "Flaming Thai Ginger & Soy Sweet Chilli on a yellow background with ginger and garlic", kind: "photo" },
      { image: packshotsGingerSoySweetChilli, alt: "Flaming Thai Ginger & Soy Sweet Chilli, 450 ml bottle", kind: "packshot" },
    ],
  },
];

export function sauceNamed(name: SauceName): Sauce {
  const sauce = SAUCES.find((s) => s.name === name);
  if (!sauce) throw new Error(`No sauce named ${name}`);
  return sauce;
}

export function sauceHref(sauce: Sauce): string {
  return `/sauces/${sauce.slug}/`;
}
