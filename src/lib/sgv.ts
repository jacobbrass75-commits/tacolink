export type CityBucket = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
};

export const cityBuckets: CityBucket[] = [
  {
    slug: "pasadena",
    name: "Pasadena",
    headline: "Pasadena taco guide",
    intro: "Old Town, late-night windows, and neighborhood taquerias.",
  },
  {
    slug: "south-pasadena",
    name: "South Pasadena",
    headline: "South Pasadena taco guide",
    intro: "Small storefronts and family-run menus near Mission Street.",
  },
  {
    slug: "alhambra",
    name: "Alhambra",
    headline: "Alhambra taco guide",
    intro: "SGV staples, family plates, and quick lunch stops.",
  },
  {
    slug: "monterey-park",
    name: "Monterey Park",
    headline: "Monterey Park taco guide",
    intro: "Pop-ups, taco counters, and weekend catering leads.",
  },
  {
    slug: "san-gabriel",
    name: "San Gabriel",
    headline: "San Gabriel taco guide",
    intro: "A compact guide to claimed taco vendors in San Gabriel.",
  },
  {
    slug: "rosemead",
    name: "Rosemead",
    headline: "Rosemead taco guide",
    intro: "Birria, pastor, and family taco packages across Rosemead.",
  },
  {
    slug: "el-monte",
    name: "El Monte",
    headline: "El Monte taco guide",
    intro: "Street taco energy, late hours, and catering-friendly vendors.",
  },
  {
    slug: "south-el-monte",
    name: "South El Monte",
    headline: "South El Monte taco guide",
    intro: "Truck stops, party trays, and neighborhood favorites.",
  },
  {
    slug: "baldwin-park",
    name: "Baldwin Park",
    headline: "Baldwin Park taco guide",
    intro: "Tijuana-style, al pastor, and weekend specials.",
  },
  {
    slug: "west-covina",
    name: "West Covina",
    headline: "West Covina taco guide",
    intro: "Mall-area bites, late-night tacos, and family bundles.",
  },
  {
    slug: "covina",
    name: "Covina",
    headline: "Covina taco guide",
    intro: "Claimed taco vendors serving Covina and nearby neighborhoods.",
  },
  {
    slug: "azusa",
    name: "Azusa",
    headline: "Azusa taco guide",
    intro: "Foothill stops, campus bites, and catering-ready menus.",
  },
  {
    slug: "duarte",
    name: "Duarte",
    headline: "Duarte taco guide",
    intro: "Quick taco runs and family-owned SGV vendors.",
  },
  {
    slug: "arcadia",
    name: "Arcadia",
    headline: "Arcadia taco guide",
    intro: "Taco counters, pop-ups, and party-friendly menus.",
  },
  {
    slug: "monrovia",
    name: "Monrovia",
    headline: "Monrovia taco guide",
    intro: "Foothill vendors, weekend specials, and catering forms.",
  },
  {
    slug: "pomona",
    name: "Pomona",
    headline: "Pomona taco guide",
    intro: "Birria, late nights, and taco trucks at the edge of the SGV.",
  },
  {
    slug: "la-puente",
    name: "La Puente",
    headline: "La Puente taco guide",
    intro: "Owner-operated stands, trays, and weekly specials.",
  },
];

export function getCityBySlug(slug: string) {
  return cityBuckets.find((city) => city.slug === slug);
}
