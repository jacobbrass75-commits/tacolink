import { cityBuckets } from "@/lib/sgv";

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  nameEs: string;
  description: string;
  descriptionEs: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
};

export type Merchant = {
  id: string;
  slug: string;
  businessName: string;
  publicDescription: string;
  publicDescriptionEs: string;
  city: string;
  citySlug: string;
  addressLine: string;
  serviceArea: string;
  phone: string;
  email: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  heroImageUrl: string;
  photos: string[];
  brandColor: string;
  tags: string[];
  isLateNight: boolean;
  hasCatering: boolean;
  plan: "starter" | "growth" | "pro";
  orderUrl: string;
  directionsUrl: string;
  hours: { label: string; value: string }[];
  menu: MenuItem[];
  approvedAt: string;
};

export const merchants: Merchant[] = [
  {
    id: "mrc_sgv_001",
    slug: "el-pastor-oro",
    businessName: "El Pastor Oro",
    publicDescription:
      "A claimed SGV pop-up focused on trompo pastor, grilled onions, and party trays for offices and weekend events.",
    publicDescriptionEs:
      "Un puesto aprobado por el comerciante con pastor de trompo, cebollitas asadas y paquetes para eventos.",
    city: "Alhambra",
    citySlug: "alhambra",
    addressLine: "Merchant-approved demo address, Alhambra, CA",
    serviceArea: "Alhambra, Monterey Park, San Gabriel",
    phone: "(626) 555-0198",
    email: "hola@elpastororo.example",
    instagramUrl: "https://www.instagram.com/",
    heroImageUrl:
      "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1400&q=85",
    photos: [
      "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1611250188496-e966043a0629?auto=format&fit=crop&w=900&q=80",
    ],
    brandColor: "#d33f1f",
    tags: ["al pastor", "late-night", "catering", "bilingual"],
    isLateNight: true,
    hasCatering: true,
    plan: "growth",
    orderUrl: "/spot/el-pastor-oro#order",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Alhambra%20CA",
    hours: [
      { label: "Mon-Thu", value: "5:00 PM - 11:00 PM" },
      { label: "Fri-Sat", value: "5:00 PM - 1:00 AM" },
      { label: "Sun", value: "4:00 PM - 10:00 PM" },
    ],
    menu: [
      {
        id: "mi_001",
        category: "Tacos",
        name: "Trompo Pastor Taco",
        nameEs: "Taco de Pastor",
        description: "Marinated pork, pineapple, onion, cilantro, house salsa.",
        descriptionEs: "Puerco adobado, pina, cebolla, cilantro y salsa de la casa.",
        price: 3.25,
        isAvailable: true,
      },
      {
        id: "mi_002",
        category: "Tacos",
        name: "Asada Taco",
        nameEs: "Taco de Asada",
        description: "Charred steak, guacamole salsa, onion, cilantro.",
        descriptionEs: "Carne asada, salsa de guacamole, cebolla y cilantro.",
        price: 3.75,
        isAvailable: true,
      },
      {
        id: "mi_003",
        category: "Catering",
        name: "Pastor Party Tray",
        nameEs: "Charola de Pastor",
        description: "Taco tray for 12-15 guests with tortillas and salsas.",
        descriptionEs: "Charola para 12-15 personas con tortillas y salsas.",
        price: 96,
        isAvailable: true,
      },
    ],
    approvedAt: "2026-05-01",
  },
  {
    id: "mrc_sgv_002",
    slug: "birria-los-santos",
    businessName: "Birria Los Santos",
    publicDescription:
      "Slow-cooked birria, consome, and weekend family packs with catering requests routed straight to the owner.",
    publicDescriptionEs:
      "Birria cocinada lento, consome y paquetes familiares de fin de semana con solicitudes directas al dueno.",
    city: "El Monte",
    citySlug: "el-monte",
    addressLine: "Merchant-approved demo address, El Monte, CA",
    serviceArea: "El Monte, South El Monte, La Puente",
    phone: "(626) 555-0124",
    email: "orders@birrialossantos.example",
    instagramUrl: "https://www.instagram.com/",
    heroImageUrl:
      "https://images.unsplash.com/photo-1604467715878-83e57e8bc129?auto=format&fit=crop&w=1400&q=85",
    photos: [
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=900&q=80",
    ],
    brandColor: "#0f8a5f",
    tags: ["birria", "family packs", "catering", "weekend"],
    isLateNight: false,
    hasCatering: true,
    plan: "starter",
    orderUrl: "/spot/birria-los-santos#order",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=El%20Monte%20CA",
    hours: [
      { label: "Wed-Fri", value: "11:00 AM - 8:00 PM" },
      { label: "Sat-Sun", value: "9:00 AM - 9:00 PM" },
      { label: "Mon-Tue", value: "Closed" },
    ],
    menu: [
      {
        id: "mi_004",
        category: "Birria",
        name: "Quesabirria Taco",
        nameEs: "Quesabirria",
        description: "Crisped tortilla, melted cheese, birria, onion, cilantro.",
        descriptionEs: "Tortilla dorada, queso, birria, cebolla y cilantro.",
        price: 4.5,
        isAvailable: true,
      },
      {
        id: "mi_005",
        category: "Birria",
        name: "Consome Cup",
        nameEs: "Vaso de Consome",
        description: "Rich birria broth with herbs, onion, and cilantro.",
        descriptionEs: "Caldo de birria con hierbas, cebolla y cilantro.",
        price: 3.5,
        isAvailable: true,
      },
      {
        id: "mi_006",
        category: "Family",
        name: "Weekend Birria Pack",
        nameEs: "Paquete Familiar de Birria",
        description: "Meat, tortillas, consome, salsas, and fixings for 6.",
        descriptionEs: "Carne, tortillas, consome, salsas y complementos para 6.",
        price: 64,
        isAvailable: true,
      },
    ],
    approvedAt: "2026-05-02",
  },
  {
    id: "mrc_sgv_003",
    slug: "tacos-nocturnos-sgv",
    businessName: "Tacos Nocturnos SGV",
    publicDescription:
      "Late-night taco stand for West Covina crowds, with bilingual menu cards and a simple QR ordering flow.",
    publicDescriptionEs:
      "Puesto nocturno en West Covina con menu bilingue y pedidos sencillos por codigo QR.",
    city: "West Covina",
    citySlug: "west-covina",
    addressLine: "Merchant-approved demo address, West Covina, CA",
    serviceArea: "West Covina, Covina, Baldwin Park",
    phone: "(626) 555-0162",
    email: "team@tacosnocturnos.example",
    tiktokUrl: "https://www.tiktok.com/",
    heroImageUrl:
      "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=1400&q=85",
    photos: [
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?auto=format&fit=crop&w=900&q=80",
    ],
    brandColor: "#164e63",
    tags: ["late-night", "asada", "qr menu", "sms promos"],
    isLateNight: true,
    hasCatering: false,
    plan: "starter",
    orderUrl: "/spot/tacos-nocturnos-sgv#order",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=West%20Covina%20CA",
    hours: [
      { label: "Thu", value: "6:00 PM - 12:00 AM" },
      { label: "Fri-Sat", value: "6:00 PM - 2:00 AM" },
      { label: "Sun", value: "5:00 PM - 11:00 PM" },
    ],
    menu: [
      {
        id: "mi_007",
        category: "Tacos",
        name: "Nocturno Asada",
        nameEs: "Asada Nocturna",
        description: "Chopped steak, roasted salsa roja, onion, cilantro.",
        descriptionEs: "Carne picada, salsa roja asada, cebolla y cilantro.",
        price: 3.5,
        isAvailable: true,
      },
      {
        id: "mi_008",
        category: "Combos",
        name: "3 Tacos + Agua Fresca",
        nameEs: "3 Tacos + Agua Fresca",
        description: "Three tacos and rotating agua fresca.",
        descriptionEs: "Tres tacos y agua fresca del dia.",
        price: 12,
        isAvailable: true,
      },
    ],
    approvedAt: "2026-05-03",
  },
];

export const cuisineTags = Array.from(
  new Set(merchants.flatMap((merchant) => merchant.tags)),
).sort();

export function getMerchantBySlug(slug: string) {
  return merchants.find((merchant) => merchant.slug === slug);
}

export function getMerchantsByCity(slug: string) {
  return merchants.filter((merchant) => merchant.citySlug === slug);
}

export function filterMerchants(options: {
  city?: string;
  query?: string;
  tag?: string;
  lateNight?: boolean;
  catering?: boolean;
}) {
  const normalizedQuery = options.query?.trim().toLowerCase();

  return merchants.filter((merchant) => {
    if (options.city && merchant.citySlug !== options.city) return false;
    if (options.tag && !merchant.tags.includes(options.tag)) return false;
    if (options.lateNight && !merchant.isLateNight) return false;
    if (options.catering && !merchant.hasCatering) return false;

    if (normalizedQuery) {
      const haystack = [
        merchant.businessName,
        merchant.publicDescription,
        merchant.city,
        merchant.tags.join(" "),
        merchant.menu.map((item) => item.name).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    }

    return true;
  });
}

export function getCoverageCities() {
  return cityBuckets.map((city) => ({
    ...city,
    merchantCount: merchants.filter((merchant) => merchant.citySlug === city.slug)
      .length,
  }));
}
