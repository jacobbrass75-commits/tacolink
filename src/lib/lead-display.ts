import "server-only";

import { getPlaceDetails, type GooglePlaceDetails } from "@/lib/google/places";
import type { Lead } from "@/lib/leads";
import { getCityCoordinates, offsetCoordinate } from "@/lib/prospecting";

export type LeadDisplayProfile = {
  title: string;
  subtitle: string;
  sourceLabel: string;
  attributionRequired: boolean;
  usingMockData: boolean;
  error?: string;
  location: { latitude: number; longitude: number };
  phone?: string | null;
  website?: string | null;
  mapsUrl?: string | null;
  address?: string | null;
  place?: GooglePlaceDetails | null;
};

export async function getLeadDisplayProfile(
  lead: Lead,
): Promise<LeadDisplayProfile> {
  if (lead.google_place_id) {
    try {
      const { place, usingMockData } = await getPlaceDetails(lead.google_place_id);
      return {
        title: place.displayName?.text ?? "Live Google Place preview",
        subtitle: place.formattedAddress ?? lead.search_query,
        sourceLabel: usingMockData ? "Synthetic Google fallback" : "Live Google preview",
        attributionRequired: true,
        usingMockData,
        location:
          place.location ??
          offsetCoordinate(getCityCoordinates(lead.city_bucket), lead.google_place_id),
        phone: place.internationalPhoneNumber ?? place.nationalPhoneNumber ?? null,
        website: place.websiteUri ?? null,
        mapsUrl: place.googleMapsUri ?? null,
        address: place.formattedAddress ?? null,
        place,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown Places error";
      return {
        title: "Google details unavailable",
        subtitle: lead.search_query,
        sourceLabel: "Stored compliant lead",
        attributionRequired: false,
        usingMockData: false,
        error: message,
        location: offsetCoordinate(getCityCoordinates(lead.city_bucket), lead.id),
        phone: null,
        website: null,
        mapsUrl: null,
        address: null,
        place: null,
      };
    }
  }

  return {
    title: lead.manual_business_name ?? `Manual lead in ${lead.city_bucket}`,
    subtitle: lead.manual_location_label ?? lead.manual_vendor_type ?? "Manual field lead",
    sourceLabel: "Manual salesperson entry",
    attributionRequired: false,
    usingMockData: false,
    location:
      lead.manual_latitude && lead.manual_longitude
        ? {
            latitude: lead.manual_latitude,
            longitude: lead.manual_longitude,
          }
        : offsetCoordinate(getCityCoordinates(lead.city_bucket), lead.id),
    phone: lead.manual_phone ?? null,
    website: null,
    mapsUrl: null,
    address: lead.manual_location_label ?? null,
    place: null,
  };
}
