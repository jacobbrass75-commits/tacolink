export type ProspectCity = {
  slug: string;
  name: string;
  territory: "SGV" | "East LA" | "Central LA" | "Southeast LA" | "South Bay";
  latitude: number;
  longitude: number;
};

export type DemoTheme =
  | "late_night_stand"
  | "birria_specialist"
  | "taco_truck"
  | "family_taqueria"
  | "catering_taquero"
  | "tijuana_style";

export type DemoStatus =
  | "not_started"
  | "generated"
  | "reviewed"
  | "ready_to_show";

export const prospectCities: ProspectCity[] = [
  { slug: "pasadena", name: "Pasadena", territory: "SGV", latitude: 34.1478, longitude: -118.1445 },
  { slug: "south-pasadena", name: "South Pasadena", territory: "SGV", latitude: 34.1161, longitude: -118.1503 },
  { slug: "alhambra", name: "Alhambra", territory: "SGV", latitude: 34.0953, longitude: -118.1270 },
  { slug: "monterey-park", name: "Monterey Park", territory: "SGV", latitude: 34.0625, longitude: -118.1228 },
  { slug: "san-gabriel", name: "San Gabriel", territory: "SGV", latitude: 34.0961, longitude: -118.1058 },
  { slug: "rosemead", name: "Rosemead", territory: "SGV", latitude: 34.0806, longitude: -118.0728 },
  { slug: "el-monte", name: "El Monte", territory: "SGV", latitude: 34.0686, longitude: -118.0276 },
  { slug: "south-el-monte", name: "South El Monte", territory: "SGV", latitude: 34.0519, longitude: -118.0467 },
  { slug: "baldwin-park", name: "Baldwin Park", territory: "SGV", latitude: 34.0853, longitude: -117.9609 },
  { slug: "west-covina", name: "West Covina", territory: "SGV", latitude: 34.0686, longitude: -117.9390 },
  { slug: "covina", name: "Covina", territory: "SGV", latitude: 34.0900, longitude: -117.8903 },
  { slug: "azusa", name: "Azusa", territory: "SGV", latitude: 34.1336, longitude: -117.9076 },
  { slug: "duarte", name: "Duarte", territory: "SGV", latitude: 34.1395, longitude: -117.9773 },
  { slug: "arcadia", name: "Arcadia", territory: "SGV", latitude: 34.1397, longitude: -118.0353 },
  { slug: "monrovia", name: "Monrovia", territory: "SGV", latitude: 34.1443, longitude: -118.0019 },
  { slug: "pomona", name: "Pomona", territory: "SGV", latitude: 34.0551, longitude: -117.7490 },
  { slug: "la-puente", name: "La Puente", territory: "SGV", latitude: 34.0200, longitude: -117.9495 },
  { slug: "east-los-angeles", name: "East Los Angeles", territory: "East LA", latitude: 34.0239, longitude: -118.1720 },
  { slug: "boyle-heights", name: "Boyle Heights", territory: "East LA", latitude: 34.0339, longitude: -118.2053 },
  { slug: "highland-park", name: "Highland Park", territory: "Central LA", latitude: 34.1150, longitude: -118.1887 },
  { slug: "lincoln-heights", name: "Lincoln Heights", territory: "Central LA", latitude: 34.0716, longitude: -118.2148 },
  { slug: "downtown-los-angeles", name: "Downtown Los Angeles", territory: "Central LA", latitude: 34.0407, longitude: -118.2468 },
  { slug: "koreatown", name: "Koreatown", territory: "Central LA", latitude: 34.0580, longitude: -118.3000 },
  { slug: "south-la", name: "South LA", territory: "Central LA", latitude: 33.9890, longitude: -118.2910 },
  { slug: "huntington-park", name: "Huntington Park", territory: "Southeast LA", latitude: 33.9817, longitude: -118.2251 },
  { slug: "bell", name: "Bell", territory: "Southeast LA", latitude: 33.9775, longitude: -118.1870 },
  { slug: "bell-gardens", name: "Bell Gardens", territory: "Southeast LA", latitude: 33.9653, longitude: -118.1515 },
  { slug: "cudahy", name: "Cudahy", territory: "Southeast LA", latitude: 33.9606, longitude: -118.1853 },
  { slug: "maywood", name: "Maywood", territory: "Southeast LA", latitude: 33.9867, longitude: -118.1853 },
  { slug: "lynwood", name: "Lynwood", territory: "Southeast LA", latitude: 33.9303, longitude: -118.2115 },
  { slug: "compton", name: "Compton", territory: "Southeast LA", latitude: 33.8958, longitude: -118.2201 },
  { slug: "long-beach", name: "Long Beach", territory: "South Bay", latitude: 33.7701, longitude: -118.1937 },
];

export const prospectQueryPatterns = [
  "taco stand in {city} CA",
  "taco truck in {city} CA",
  "street tacos in {city} CA",
  "late night taco truck in {city} CA",
  "birria tacos in {city} CA",
  "tacos al pastor in {city} CA",
  "tacos estilo Tijuana in {city} CA",
  "taquero catering in {city} CA",
];

export const demoThemeLabels: Record<DemoTheme, string> = {
  late_night_stand: "Late-night street stand",
  birria_specialist: "Birria specialist",
  taco_truck: "Taco truck",
  family_taqueria: "Family taqueria",
  catering_taquero: "Catering taquero",
  tijuana_style: "Tijuana-style stand",
};

export const demoThemeStyles: Record<
  DemoTheme,
  { accent: string; surface: string; headline: string; pitch: string }
> = {
  late_night_stand: {
    accent: "bg-red-700",
    surface: "from-neutral-950 via-red-950 to-amber-950",
    headline: "Tonight's taco line, online",
    pitch: "Built for late-night hours, fast calls, map directions, and weekly specials.",
  },
  birria_specialist: {
    accent: "bg-amber-700",
    surface: "from-amber-950 via-red-900 to-orange-800",
    headline: "Birria orders without the back-and-forth",
    pitch: "Show consommé, trays, party packs, and weekend specials in one clean menu.",
  },
  taco_truck: {
    accent: "bg-cyan-700",
    surface: "from-cyan-950 via-neutral-900 to-red-900",
    headline: "Truck schedule, menu, and orders in one tap",
    pitch: "Make it easy to find the truck, call ahead, and scan the QR menu.",
  },
  family_taqueria: {
    accent: "bg-emerald-700",
    surface: "from-emerald-950 via-stone-900 to-red-900",
    headline: "A clean site for a neighborhood favorite",
    pitch: "Bilingual menu, photos, directions, and catering requests for loyal customers.",
  },
  catering_taquero: {
    accent: "bg-orange-700",
    surface: "from-orange-950 via-red-900 to-yellow-800",
    headline: "Turn party questions into catering leads",
    pitch: "Capture date, headcount, taco bar or tray pickup, budget, and notes.",
  },
  tijuana_style: {
    accent: "bg-fuchsia-700",
    surface: "from-fuchsia-950 via-red-950 to-amber-900",
    headline: "Tijuana-style energy with pro ordering tools",
    pitch: "Highlight asada, adobada, handmade tortillas, salsas, and QR ordering.",
  },
};

export function makeProspectQuery(pattern: string, cityName: string) {
  return pattern.replace("{city}", cityName);
}

export function getProspectCity(name: string) {
  return prospectCities.find(
    (city) => city.name.toLowerCase() === name.toLowerCase(),
  );
}

export function getCityCoordinates(name: string) {
  const city = getProspectCity(name);
  return city
    ? { latitude: city.latitude, longitude: city.longitude }
    : { latitude: 34.0522, longitude: -118.2437 };
}

export function inferDemoTheme(input: {
  searchQuery?: string | null;
  manualVendorType?: string | null;
  scoreReasons?: string[] | null;
}) {
  const text = [
    input.searchQuery,
    input.manualVendorType,
    ...(input.scoreReasons ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (text.includes("birria")) return "birria_specialist";
  if (text.includes("tijuana") || text.includes("adobada")) return "tijuana_style";
  if (text.includes("catering") || text.includes("taquero")) return "catering_taquero";
  if (text.includes("late night") || text.includes("night")) return "late_night_stand";
  if (text.includes("truck")) return "taco_truck";
  return "family_taqueria";
}

export function offsetCoordinate(
  coordinate: { latitude: number; longitude: number },
  seed: string,
) {
  const hash = Array.from(seed).reduce((total, char) => total + char.charCodeAt(0), 0);
  const latOffset = ((hash % 19) - 9) * 0.0025;
  const lngOffset = (((hash / 19) % 19) - 9) * 0.0025;

  return {
    latitude: Number((coordinate.latitude + latOffset).toFixed(6)),
    longitude: Number((coordinate.longitude + lngOffset).toFixed(6)),
  };
}
