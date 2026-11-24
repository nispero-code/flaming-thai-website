// The wholesale enquiry form's choices. The page renders them and the Worker accepts only these,
// so they are defined once here.

export const BUSINESS_TYPES = [
  "Restaurant",
  "Bar or pub",
  "Café or takeaway",
  "Catering or food service",
  "Hotel or venue",
  "Retailer or deli",
  "Distributor",
  "Other",
] as const;
export type BusinessType = (typeof BUSINESS_TYPES)[number];

export const MONTHLY_VOLUMES = [
  "Under 5 cases",
  "5 to 20 cases",
  "20 to 50 cases",
  "More than 50 cases",
  "Not sure yet",
] as const;
export type MonthlyVolume = (typeof MONTHLY_VOLUMES)[number];

export const SAUCE_NAMES = [
  "Sriracha",
  "Extra Hot Sriracha",
  "Mild Sriracha",
  "Sriracha Mayo",
  "Extra Hot Sriracha Mayo",
  "Sriracha Ketchup",
  "Korean Gochujang",
  "Asian Sticky BBQ",
  "Sweet Chilli",
  "Ginger & Soy Sweet Chilli",
] as const;
export type SauceName = (typeof SAUCE_NAMES)[number];

export const FIELD_LIMITS = {
  name: 120,
  business: 160,
  email: 254,
  phone: 40,
  city: 120,
  message: 4000,
} as const;
