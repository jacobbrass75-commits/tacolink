"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  appendLeadContactAttempt,
  convertLeadToMerchant,
  createLeadFromPlace,
  createManualLead,
  generateLeadDemo,
  updateLeadSalesFields,
  type LeadStatus,
} from "@/lib/leads";
import { makeProspectQuery, type DemoStatus, type DemoTheme } from "@/lib/prospecting";
import { searchPlacesText } from "@/lib/google/places";

export async function saveLeadAction(formData: FormData) {
  const googlePlaceId = String(formData.get("google_place_id") ?? "");
  const cityBucket = String(formData.get("city_bucket") ?? "Los Angeles");
  const searchQuery = String(formData.get("search_query") ?? "");

  if (!googlePlaceId) {
    redirect("/admin/leads?error=missing_place_id");
  }

  const lead = await createLeadFromPlace({
    googlePlaceId,
    cityBucket,
    searchQuery,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  redirect(`/admin/leads/${lead.id}`);
}

export async function scanLeadsAction(formData: FormData) {
  const city = String(formData.get("city") ?? "El Monte");
  const query = String(formData.get("query") ?? `taco stand in ${city} CA`);
  const search = await searchPlacesText({ query });
  const saved = [];

  for (const place of search.places) {
    saved.push(
      await createLeadFromPlace({
        googlePlaceId: place.id,
        cityBucket: city,
        searchQuery: query,
      }),
    );
  }

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  redirect(
    `/admin/leads?scanned=${saved.length}&city=${encodeURIComponent(city)}&mock=${
      search.usingMockData ? "1" : "0"
    }`,
  );
}

export async function scanSmallBatchAction() {
  const scanPlan = [
    ["El Monte", "taco truck in {city} CA"],
    ["Boyle Heights", "taco stand in {city} CA"],
    ["East Los Angeles", "street tacos in {city} CA"],
    ["Huntington Park", "late night taco truck in {city} CA"],
  ] as const;
  let savedCount = 0;

  for (const [city, pattern] of scanPlan) {
    const query = makeProspectQuery(pattern, city);
    const search = await searchPlacesText({ query });

    for (const place of search.places.slice(0, 4)) {
      await createLeadFromPlace({
        googlePlaceId: place.id,
        cityBucket: city,
        searchQuery: query,
      });
      savedCount += 1;
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  redirect(`/admin/leads?batch_scanned=${savedCount}`);
}

export async function createManualLeadAction(formData: FormData) {
  const businessName = String(formData.get("manual_business_name") ?? "").trim();
  const cityBucket = String(formData.get("city_bucket") ?? "Los Angeles").trim();
  const latitude = parseOptionalNumber(formData.get("manual_latitude"));
  const longitude = parseOptionalNumber(formData.get("manual_longitude"));

  if (!businessName) {
    redirect("/admin/leads?error=missing_manual_name");
  }

  const lead = await createManualLead({
    businessName,
    cityBucket,
    locationLabel: String(formData.get("manual_location_label") ?? ""),
    phone: String(formData.get("manual_phone") ?? ""),
    instagramUrl: String(formData.get("manual_instagram_url") ?? ""),
    contactHint: String(formData.get("manual_contact_hint") ?? ""),
    vendorType: String(formData.get("manual_vendor_type") ?? ""),
    latitude,
    longitude,
    internalNotes: String(formData.get("internal_notes") ?? ""),
  });

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  redirect(`/admin/leads/${lead.id}?manual=1`);
}

export async function updateLeadAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const leadStatus = String(formData.get("lead_status") ?? "new") as LeadStatus;
  const internalNotes = String(formData.get("internal_notes") ?? "");
  const nextFollowUpRaw = String(formData.get("next_follow_up_at") ?? "");
  const leadScoreRaw = String(formData.get("lead_score") ?? "");
  const scoreReasons = String(formData.get("score_reasons") ?? "")
    .split("\n")
    .map((reason) => reason.trim())
    .filter(Boolean);

  if (!id) redirect("/admin/leads?error=missing_lead_id");

  await updateLeadSalesFields({
    id,
    leadStatus,
    internalNotes,
    nextFollowUpAt: nextFollowUpRaw ? new Date(nextFollowUpRaw).toISOString() : null,
    leadScore: leadScoreRaw ? Number(leadScoreRaw) : null,
    scoreReasons,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id}`);
  redirect(`/admin/leads/${id}?saved=1`);
}

export async function contactOwnerAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const channel = String(formData.get("channel") ?? "owner research");
  const message = String(formData.get("message") ?? "").trim();
  const nextFollowUpRaw = String(formData.get("next_follow_up_at") ?? "");

  if (!id) redirect("/admin/leads?error=missing_lead_id");
  if (!message) redirect(`/admin/leads/${id}?error=missing_contact_note`);

  await appendLeadContactAttempt({
    id,
    channel,
    message,
    nextFollowUpAt: nextFollowUpRaw ? new Date(nextFollowUpRaw).toISOString() : null,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id}`);
  redirect(`/admin/leads/${id}?contacted=1`);
}

export async function generateDemoAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const theme = String(formData.get("demo_theme") ?? "") as DemoTheme;

  if (!id) redirect("/admin/leads?error=missing_lead_id");

  await generateLeadDemo({ id, theme });

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id}`);
  revalidatePath(`/admin/leads/${id}/demo`);
  redirect(`/admin/leads/${id}/demo?generated=1`);
}

export async function updateDemoStatusAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("demo_status") ?? "generated") as DemoStatus;
  const theme = String(formData.get("demo_theme") ?? "") as DemoTheme;

  if (!id) redirect("/admin/leads?error=missing_lead_id");

  await generateLeadDemo({ id, theme, status });

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id}`);
  revalidatePath(`/admin/leads/${id}/demo`);
  redirect(`/admin/leads/${id}/demo?saved=1`);
}

export async function convertLeadAction(formData: FormData) {
  const leadId = String(formData.get("lead_id") ?? "");
  const businessName = String(formData.get("business_name") ?? "");
  const publicDescription = String(formData.get("public_description") ?? "");

  if (!leadId || !businessName || !publicDescription) {
    redirect(`/admin/leads/${leadId}?error=missing_merchant_fields`);
  }

  await convertLeadToMerchant({
    leadId,
    businessName,
    publicDescription,
    ownerEmail: String(formData.get("owner_email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    city: String(formData.get("city") ?? ""),
    serviceArea: String(formData.get("service_area") ?? ""),
    plan: String(formData.get("plan") ?? "starter") as "starter" | "growth" | "pro",
  });

  revalidatePath("/admin/leads");
  revalidatePath("/admin/merchants");
  redirect("/admin/merchants?converted=1");
}

function parseOptionalNumber(value: FormDataEntryValue | null) {
  const raw = String(value ?? "").trim();
  if (!raw) return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : null;
}
