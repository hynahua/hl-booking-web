export type VenueType = "restaurant" | "hotel" | "venue";

export type ArtKind =
  | "harbour"
  | "dining"
  | "bar"
  | "tower"
  | "resort"
  | "boutique"
  | "hall"
  | "garden"
  | "rooftop";

export type Venue = {
  slug: string;
  type: VenueType;
  name: string;
  suburb: string;
  tagline: string;
  description: string;
  /** 1–4, shown as $ signs */
  priceLevel: 1 | 2 | 3 | 4;
  features: string[];
  /** Which built-in SVG illustration to show until a real image exists. */
  art: ArtKind;
  /** Optional path under /public to a real or generated photo. */
  image?: string;
  /** Prompt to use when generating a photo for this venue later. */
  imagePrompt: string;
};

export const CATEGORIES: Record<
  VenueType,
  { label: string; plural: string; blurb: string; art: ArtKind }
> = {
  restaurant: {
    label: "Restaurant",
    plural: "Restaurants",
    blurb: "Book a table for lunch, dinner or a long weekend brunch.",
    art: "dining",
  },
  hotel: {
    label: "Hotel",
    plural: "Hotels",
    blurb: "Reserve rooms for a city break, a work trip or a staycation.",
    art: "tower",
  },
  venue: {
    label: "Venue",
    plural: "Venues",
    blurb: "Host a party, wedding or company event in a space that fits.",
    art: "hall",
  },
};

export const VENUE_TYPES = Object.keys(CATEGORIES) as VenueType[];

export function isVenueType(value: string): value is VenueType {
  return (VENUE_TYPES as string[]).includes(value);
}

/**
 * Demo data. Names are well-known Melbourne businesses; descriptions are our
 * own short summaries. Bookings made here are NOT sent to these businesses.
 */
export const VENUES: Venue[] = [
  {
    slug: "chin-chin",
    type: "restaurant",
    name: "Chin Chin",
    suburb: "Melbourne CBD",
    tagline: "Lively Southeast Asian–inspired dining on Flinders Lane",
    description:
      "A busy, high-energy laneway restaurant known for bold, shareable Southeast Asian–inspired dishes.",
    priceLevel: 2,
    features: ["Share plates", "Laneway", "Groups"],
    art: "bar",
    imagePrompt:
      "Lively laneway restaurant at night, neon cyan signage, busy counter, steam rising from bowls, photorealistic, no logos",
  },
  {
    slug: "attica",
    type: "restaurant",
    name: "Attica",
    suburb: "Ripponlea",
    tagline: "Acclaimed tasting menus built on Australian produce",
    description:
      "A celebrated fine-dining restaurant serving a seasonal tasting menu that showcases native Australian ingredients.",
    priceLevel: 4,
    features: ["Tasting menu", "Native ingredients", "Special occasions"],
    art: "dining",
    imagePrompt:
      "Intimate fine-dining room, candlelit tables, pendant lights, dark blue and warm tones, photorealistic, no logos",
  },
  {
    slug: "vue-de-monde",
    type: "restaurant",
    name: "Vue de monde",
    suburb: "Melbourne CBD",
    tagline: "Fine dining high above the city",
    description:
      "Contemporary fine dining with sweeping views across Melbourne from the top of the Rialto tower.",
    priceLevel: 4,
    features: ["City views", "Tasting menu", "Private dining"],
    art: "harbour",
    imagePrompt:
      "Fine-dining tables beside tall windows overlooking a city and river at dusk, deep blue sky, cyan reflections, photorealistic, no logos",
  },
  {
    slug: "the-langham-melbourne",
    type: "hotel",
    name: "The Langham, Melbourne",
    suburb: "Southbank",
    tagline: "Classic luxury on the Yarra River",
    description:
      "An elegant riverside hotel in Southbank, close to the arts precinct and the city centre.",
    priceLevel: 4,
    features: ["Riverside", "Spa", "Afternoon tea"],
    art: "tower",
    imagePrompt:
      "Luxury hotel tower at night beside a river, glowing windows, deep navy sky, photorealistic, no logos",
  },
  {
    slug: "crown-towers-melbourne",
    type: "hotel",
    name: "Crown Towers Melbourne",
    suburb: "Southbank",
    tagline: "Resort-style stays in the heart of Southbank",
    description:
      "A large luxury hotel within the Crown complex, with a pool, spa and restaurants on site.",
    priceLevel: 4,
    features: ["Pool", "Spa", "Dining on site"],
    art: "resort",
    imagePrompt:
      "Resort-style hotel pool at blue hour with palm trees and city lights, photorealistic, no logos",
  },
  {
    slug: "the-hotel-windsor",
    type: "hotel",
    name: "The Hotel Windsor",
    suburb: "East Melbourne",
    tagline: "A grand heritage hotel opposite Parliament",
    description:
      "One of Australia's oldest grand hotels, with classic rooms a short walk from the Treasury Gardens.",
    priceLevel: 3,
    features: ["Heritage", "Central location", "Afternoon tea"],
    art: "boutique",
    imagePrompt:
      "Classic heritage hotel bedroom, soft lamp light, navy and cream decor, tall window with city view, photorealistic, no logos",
  },
  {
    slug: "royal-exhibition-building",
    type: "venue",
    name: "Royal Exhibition Building",
    suburb: "Carlton",
    tagline: "A World Heritage–listed hall for grand events",
    description:
      "A 19th-century exhibition hall in the Carlton Gardens, used for exhibitions, gala dinners and large events.",
    priceLevel: 4,
    features: ["Heritage", "Large capacity", "Gala dinners"],
    art: "hall",
    imagePrompt:
      "Grand heritage exhibition hall set for a gala dinner, chandeliers, long banquet tables, blue uplighting, photorealistic, no logos",
  },
  {
    slug: "royal-botanic-gardens-victoria",
    type: "venue",
    name: "Royal Botanic Gardens Victoria",
    suburb: "South Yarra",
    tagline: "Garden ceremonies and outdoor celebrations",
    description:
      "Lawns and garden spaces in the city's botanic gardens, popular for wedding ceremonies and outdoor events.",
    priceLevel: 3,
    features: ["Outdoor", "Weddings", "Picnics"],
    art: "garden",
    imagePrompt:
      "Garden lawn event at dusk with string lights and a floral arch, photorealistic, no logos",
  },
  {
    slug: "eureka-89",
    type: "venue",
    name: "Eureka 89",
    suburb: "Southbank",
    tagline: "Events with views from the 89th floor",
    description:
      "A function space near the top of Eureka Tower, suited to cocktail parties, dinners and launches.",
    priceLevel: 4,
    features: ["City views", "Cocktail events", "Dinners"],
    art: "rooftop",
    imagePrompt:
      "High-rise event space at night overlooking a city skyline, cocktail tables, cyan and navy lighting, photorealistic, no logos",
  },
];

export function getVenue(slug: string): Venue | undefined {
  return VENUES.find((v) => v.slug === slug);
}

export function venuesOfType(type: VenueType): Venue[] {
  return VENUES.filter((v) => v.type === type);
}
