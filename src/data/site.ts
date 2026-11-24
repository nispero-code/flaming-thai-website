export const NAV = [
  { label: "Sauces", href: "/#range" },
  { label: "Recipes", href: "/recipes/" },
  { label: "Our story", href: "/our-story/" },
  { label: "Stockists", href: "/#stockists" },
  { label: "Contact", href: "/contact/" },
] as const;

// There is no online shop yet (TODO.md), so "Shop sauces" goes to the stockist list.
export const SHOP_HREF = "/#stockists";

export const CONTACT = {
  wholesaleName: "Dom",
  wholesaleEmail: "dom@malincofoods.co.za",
  generalEmail: "info@flamingthai.co.za",
  phoneDisplay: "021 701 0640",
  phoneHref: "tel:+27217010640",
  officeHours: "08:00 – 16:00",
  company: "Malinco Foods (Pty) Ltd",
  addressLines: ["11 Westlake Drive, Westlake", "Cape Town, South Africa"],
  directionsHref: "https://www.google.com/maps/search/?api=1&query=11+Westlake+Drive%2C+Westlake%2C+Cape+Town",
  malincoHref: "https://malincofoods.co.za",
} as const;

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/flaming_thai/" },
  // TikTok: the brand's own account isn't known yet (TODO.md).
] as const;

export const STOCKISTS = ["Checkers", "Pick n Pay", "Spar", "Food Lover’s Market", "Makro", "Walmart"] as const;
