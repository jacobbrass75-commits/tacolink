import "server-only";

import { hasGooglePlacesConfig, serverEnv } from "@/lib/env";
import {
  getCityCoordinates,
  offsetCoordinate,
} from "@/lib/prospecting";
import { slugify } from "@/lib/utils";

const TEXT_SEARCH_ENDPOINT = "https://places.googleapis.com/v1/places:searchText";
const DETAILS_ENDPOINT = "https://places.googleapis.com/v1/places";

export type GooglePlaceSearchResult = {
  id: string;
  displayName?: { text: string; languageCode?: string };
  formattedAddress?: string;
  googleMapsUri?: string;
  businessStatus?: string;
  location?: { latitude: number; longitude: number };
};

export type GooglePlaceDetails = GooglePlaceSearchResult & {
  internationalPhoneNumber?: string;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  currentOpeningHours?: {
    weekdayDescriptions?: string[];
  };
  photos?: {
    name: string;
    widthPx?: number;
    heightPx?: number;
    authorAttributions?: {
      displayName?: string;
      uri?: string;
      photoUri?: string;
    }[];
  }[];
  rating?: number;
  userRatingCount?: number;
};

type TextSearchResponse = {
  places?: GooglePlaceSearchResult[];
  nextPageToken?: string;
};

const searchFieldMask = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.location",
  "places.googleMapsUri",
  "places.businessStatus",
  "nextPageToken",
].join(",");

const detailsFieldMask = [
  "id",
  "displayName",
  "formattedAddress",
  "location",
  "googleMapsUri",
  "businessStatus",
  "internationalPhoneNumber",
  "nationalPhoneNumber",
  "websiteUri",
  "currentOpeningHours",
  "photos",
  "rating",
  "userRatingCount",
].join(",");

export function isPlacesConfigured() {
  return hasGooglePlacesConfig;
}

export async function searchPlacesText({
  query,
  city,
  pageToken,
}: {
  query: string;
  city?: string;
  pageToken?: string;
}) {
  const textQuery = city ? `${query} in ${city} CA` : query;

  if (!hasGooglePlacesConfig) {
    return {
      places: getMockSearchResults(textQuery),
      nextPageToken: undefined,
      usingMockData: true,
    };
  }

  const response = await fetch(TEXT_SEARCH_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": serverEnv.GOOGLE_PLACES_API_KEY!,
      "X-Goog-FieldMask": searchFieldMask,
    },
    body: JSON.stringify({
      textQuery,
      pageSize: 10,
      pageToken,
      regionCode: "US",
      languageCode: "en",
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Google Places Text Search failed: ${message}`);
  }

  const data = (await response.json()) as TextSearchResponse;

  return {
    places: data.places ?? [],
    nextPageToken: data.nextPageToken,
    usingMockData: false,
  };
}

export async function getPlaceDetails(placeId: string) {
  if (!hasGooglePlacesConfig) {
    return {
      place: getMockPlaceDetails(placeId),
      usingMockData: true,
    };
  }

  const response = await fetch(`${DETAILS_ENDPOINT}/${encodeURIComponent(placeId)}`, {
    headers: {
      "X-Goog-Api-Key": serverEnv.GOOGLE_PLACES_API_KEY!,
      "X-Goog-FieldMask": detailsFieldMask,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Google Place Details failed: ${message}`);
  }

  return {
    place: (await response.json()) as GooglePlaceDetails,
    usingMockData: false,
  };
}

function getMockSearchResults(query: string): GooglePlaceSearchResult[] {
  const city = extractCityFromQuery(query);
  const base = getCityCoordinates(city);
  const slug = slugify(query);

  return [
    {
      id: `mock-${slug}-stand`,
      displayName: { text: syntheticName(query, "stand") },
      formattedAddress: `Server-only preview near ${city}: ${query}`,
      googleMapsUri: "https://www.google.com/maps",
      businessStatus: "OPERATIONAL",
      location: offsetCoordinate(base, `${query}-stand`),
    },
    {
      id: `mock-${slug}-truck`,
      displayName: { text: syntheticName(query, "truck") },
      formattedAddress: `Mock taco truck lead. Add GOOGLE_PLACES_API_KEY for live results.`,
      googleMapsUri: "https://www.google.com/maps",
      businessStatus: "OPERATIONAL",
      location: offsetCoordinate(base, `${query}-truck`),
    },
  ];
}

function getMockPlaceDetails(placeId: string): GooglePlaceDetails {
  const legacy = legacyMockDetails[placeId];
  if (legacy) return legacy;

  const readable = placeId
    .replace(/^mock-/, "")
    .replace(/-(stand|truck)$/, "")
    .split("-")
    .filter(Boolean)
    .slice(0, 5)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  const city = extractCityFromQuery(readable);
  const location = offsetCoordinate(getCityCoordinates(city), placeId);

  return {
    id: placeId,
    displayName: { text: readable || "Mock live Google Place preview" },
    formattedAddress: `Synthetic live preview near ${city}. The lead record stores only compliant metadata.`,
    googleMapsUri: "https://www.google.com/maps",
    businessStatus: "OPERATIONAL",
    location,
    internationalPhoneNumber: "+1 626-555-0100",
    websiteUri: "https://example.com",
    currentOpeningHours: {
      weekdayDescriptions: [
        "Monday: 5:00 PM - 11:00 PM",
        "Tuesday: 5:00 PM - 11:00 PM",
        "Wednesday: 5:00 PM - 11:00 PM",
        "Thursday: 5:00 PM - 11:00 PM",
        "Friday: 5:00 PM - 1:00 AM",
        "Saturday: 5:00 PM - 1:00 AM",
        "Sunday: 4:00 PM - 10:00 PM",
      ],
    },
    rating: 4.6,
    userRatingCount: 128,
  };
}

const legacyMockDetails: Record<string, GooglePlaceDetails> = {
  "mock-place-sgv-001": {
    id: "mock-place-sgv-001",
    displayName: { text: "Mock late-night taco stand" },
    formattedAddress:
      "Synthetic display data near Alhambra. The lead record stores only the place ID.",
    googleMapsUri: "https://www.google.com/maps",
    businessStatus: "OPERATIONAL",
    location: { latitude: 34.0953, longitude: -118.127 },
    internationalPhoneNumber: "+1 626-555-0100",
    websiteUri: "https://example.com",
    currentOpeningHours: {
      weekdayDescriptions: [
        "Monday: 5:00 PM - 11:00 PM",
        "Tuesday: 5:00 PM - 11:00 PM",
        "Wednesday: 5:00 PM - 11:00 PM",
        "Thursday: 5:00 PM - 11:00 PM",
        "Friday: 5:00 PM - 1:00 AM",
        "Saturday: 5:00 PM - 1:00 AM",
        "Sunday: 4:00 PM - 10:00 PM",
      ],
    },
    rating: 4.6,
    userRatingCount: 128,
  },
  "mock-place-sgv-002": {
    id: "mock-place-sgv-002",
    displayName: { text: "Mock El Monte taco truck" },
    formattedAddress:
      "Synthetic display data near El Monte. The lead record stores only the place ID.",
    googleMapsUri: "https://www.google.com/maps",
    businessStatus: "OPERATIONAL",
    location: { latitude: 34.0749, longitude: -118.012 },
    internationalPhoneNumber: "+1 626-555-0100",
    websiteUri: "https://example.com",
    currentOpeningHours: {
      weekdayDescriptions: [
        "Monday: 6:00 PM - 12:00 AM",
        "Tuesday: 6:00 PM - 12:00 AM",
        "Wednesday: 6:00 PM - 12:00 AM",
        "Thursday: 6:00 PM - 12:00 AM",
        "Friday: 6:00 PM - 2:00 AM",
        "Saturday: 6:00 PM - 2:00 AM",
        "Sunday: 5:00 PM - 11:00 PM",
      ],
    },
    rating: 4.7,
    userRatingCount: 94,
  },
};

function extractCityFromQuery(query: string) {
  const match = query.match(/\bin\s+(.+?)\s+CA\b/i);
  return match?.[1]?.trim() || "Los Angeles";
}

function syntheticName(query: string, type: "stand" | "truck") {
  if (query.toLowerCase().includes("birria")) {
    return type === "truck" ? "Mock Birria Truck Lead" : "Mock Birria Stand Lead";
  }
  if (query.toLowerCase().includes("tijuana")) {
    return "Mock Tijuana-Style Taco Lead";
  }
  if (query.toLowerCase().includes("late night")) {
    return "Mock Late-Night Taco Lead";
  }
  return type === "truck" ? "Mock Taco Truck Lead" : "Mock Taco Stand Lead";
}
