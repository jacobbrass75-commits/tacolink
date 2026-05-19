import "server-only";

import { hasSupabaseAdminConfig } from "@/lib/env";
import type { Database } from "@/lib/database.types";
import {
  inferDemoTheme,
  type DemoStatus,
  type DemoTheme,
} from "@/lib/prospecting";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils";

export type LeadStatus =
  | "new"
  | "reviewed"
  | "contacted"
  | "interested"
  | "signed"
  | "rejected";

export type LeadSource = "google_places_text_search" | "manual";

export type Lead = {
  id: string;
  google_place_id: string | null;
  source: LeadSource | string;
  city_bucket: string;
  search_query: string;
  lead_status: LeadStatus;
  internal_notes?: string | null;
  last_contacted_at?: string | null;
  next_follow_up_at?: string | null;
  lead_score?: number | null;
  score_reasons?: string[] | null;
  contact_history?: string[] | null;
  manual_business_name?: string | null;
  manual_location_label?: string | null;
  manual_phone?: string | null;
  manual_instagram_url?: string | null;
  manual_contact_hint?: string | null;
  manual_vendor_type?: string | null;
  manual_latitude?: number | null;
  manual_longitude?: number | null;
  demo_status: DemoStatus;
  demo_theme: DemoTheme;
  demo_generated_at?: string | null;
  created_at: string;
};

type LeadInsert = Database["public"]["Tables"]["leads"]["Insert"];
type LeadUpdate = Database["public"]["Tables"]["leads"]["Update"];

const leadSelect = [
  "id",
  "google_place_id",
  "source",
  "city_bucket",
  "search_query",
  "lead_status",
  "internal_notes",
  "last_contacted_at",
  "next_follow_up_at",
  "lead_score",
  "score_reasons",
  "contact_history",
  "manual_business_name",
  "manual_location_label",
  "manual_phone",
  "manual_instagram_url",
  "manual_contact_hint",
  "manual_vendor_type",
  "manual_latitude",
  "manual_longitude",
  "demo_status",
  "demo_theme",
  "demo_generated_at",
  "created_at",
].join(",");

export const sampleLeads: Lead[] = [
  {
    id: "lead_mock_001",
    google_place_id: "mock-place-sgv-001",
    source: "google_places_text_search",
    city_bucket: "Alhambra",
    search_query: "street tacos in Alhambra CA",
    lead_status: "reviewed",
    internal_notes:
      "Synthetic sample. Lead rows intentionally do not store Google names, addresses, ratings, reviews, or photos.",
    last_contacted_at: null,
    next_follow_up_at: "2026-05-21T17:00:00.000Z",
    lead_score: 82,
    score_reasons: ["No clear website", "Catering potential", "Owner-operated"],
    contact_history: ["2026-05-17: Reviewed from synthetic Places fallback."],
    manual_business_name: null,
    manual_location_label: null,
    manual_phone: null,
    manual_instagram_url: null,
    manual_contact_hint: null,
    manual_vendor_type: null,
    manual_latitude: null,
    manual_longitude: null,
    demo_status: "generated",
    demo_theme: "late_night_stand",
    demo_generated_at: "2026-05-17T19:00:00.000Z",
    created_at: "2026-05-17T09:00:00.000Z",
  },
  {
    id: "lead_mock_002",
    google_place_id: "mock-place-sgv-002",
    source: "google_places_text_search",
    city_bucket: "El Monte",
    search_query: "taco truck in El Monte CA",
    lead_status: "contacted",
    internal_notes: "Synthetic sample for pipeline layout.",
    last_contacted_at: "2026-05-14T16:00:00.000Z",
    next_follow_up_at: "2026-05-23T18:00:00.000Z",
    lead_score: 68,
    score_reasons: ["Late-night demand", "Instagram presence"],
    contact_history: ["2026-05-14: Called listed number and asked for owner."],
    manual_business_name: null,
    manual_location_label: null,
    manual_phone: null,
    manual_instagram_url: null,
    manual_contact_hint: null,
    manual_vendor_type: null,
    manual_latitude: null,
    manual_longitude: null,
    demo_status: "not_started",
    demo_theme: "taco_truck",
    demo_generated_at: null,
    created_at: "2026-05-17T09:30:00.000Z",
  },
  {
    id: "lead_manual_001",
    google_place_id: null,
    source: "manual",
    city_bucket: "Boyle Heights",
    search_query: "manual field find",
    lead_status: "new",
    internal_notes:
      "Manual lead from a drive-by note. This row intentionally stores only salesperson-entered details.",
    last_contacted_at: null,
    next_follow_up_at: "2026-05-24T18:00:00.000Z",
    lead_score: 74,
    score_reasons: ["Food truck", "Owner likely on-site", "Catering angle"],
    contact_history: ["2026-05-19: Added from field prospecting note."],
    manual_business_name: "Manual Boyle Heights taco truck",
    manual_location_label: "Near Whittier Blvd and Soto St",
    manual_phone: null,
    manual_instagram_url: null,
    manual_contact_hint: "Visit around dinner and ask for the owner or manager.",
    manual_vendor_type: "taco truck",
    manual_latitude: 34.0239,
    manual_longitude: -118.2051,
    demo_status: "not_started",
    demo_theme: "taco_truck",
    demo_generated_at: null,
    created_at: "2026-05-19T14:00:00.000Z",
  },
];

const demoLeadStore = [...sampleLeads];

export async function listLeads() {
  if (!hasSupabaseAdminConfig) {
    return [...demoLeadStore].sort(sortNewest);
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .select(leadSelect)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as Lead[];
}

export async function getLeadById(id: string) {
  if (!hasSupabaseAdminConfig) {
    return demoLeadStore.find((lead) => lead.id === id);
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .select(leadSelect)
    .eq("id", id)
    .single();

  if (error) throw error;
  return data as unknown as Lead;
}

export async function createLeadFromPlace(input: {
  googlePlaceId: string;
  cityBucket: string;
  searchQuery: string;
}) {
  const demoTheme = inferDemoTheme({ searchQuery: input.searchQuery });
  const lead: LeadInsert = {
    google_place_id: input.googlePlaceId,
    source: "google_places_text_search",
    city_bucket: input.cityBucket,
    search_query: input.searchQuery,
    lead_status: "new",
    lead_score: 50,
    score_reasons: ["New prospect from scan"],
    demo_status: "not_started",
    demo_theme: demoTheme,
  };

  if (!hasSupabaseAdminConfig) {
    const existing = demoLeadStore.find(
      (storedLead) => storedLead.google_place_id === input.googlePlaceId,
    );
    if (existing) return existing;

    const now = new Date().toISOString();
    const created = {
      ...normalizeLeadDefaults(lead),
      id: `local_${slugify(input.googlePlaceId)}`,
      created_at: now,
    };
    demoLeadStore.unshift(created);
    return created;
  }

  const supabase = createSupabaseAdminClient();
  const { data: existing, error: existingError } = await supabase
    .from("leads")
    .select(leadSelect)
    .eq("google_place_id", input.googlePlaceId)
    .maybeSingle();

  if (existingError) throw existingError;
  if (existing) return existing as unknown as Lead;

  const { data, error } = await supabase
    .from("leads")
    .insert(lead)
    .select(leadSelect)
    .single();

  if (error) throw error;
  return data as unknown as Lead;
}

export async function createManualLead(input: {
  businessName: string;
  cityBucket: string;
  locationLabel?: string | null;
  phone?: string | null;
  instagramUrl?: string | null;
  contactHint?: string | null;
  vendorType?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  internalNotes?: string | null;
}) {
  const demoTheme = inferDemoTheme({
    searchQuery: input.vendorType,
    manualVendorType: input.vendorType,
  });
  const lead: LeadInsert = {
    google_place_id: null,
    source: "manual",
    city_bucket: input.cityBucket,
    search_query: "manual field find",
    lead_status: "new",
    internal_notes: input.internalNotes || null,
    lead_score: 55,
    score_reasons: input.vendorType ? [input.vendorType] : ["Manual lead"],
    contact_history: ["Manual lead added by salesperson."],
    manual_business_name: input.businessName,
    manual_location_label: input.locationLabel || null,
    manual_phone: input.phone || null,
    manual_instagram_url: input.instagramUrl || null,
    manual_contact_hint: input.contactHint || null,
    manual_vendor_type: input.vendorType || null,
    manual_latitude: input.latitude ?? null,
    manual_longitude: input.longitude ?? null,
    demo_status: "not_started",
    demo_theme: demoTheme,
  };

  if (!hasSupabaseAdminConfig) {
    const now = new Date().toISOString();
    const created = {
      ...normalizeLeadDefaults(lead),
      id: `manual_${Date.now()}`,
      created_at: now,
    };
    demoLeadStore.unshift(created);
    return created;
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .insert(lead)
    .select(leadSelect)
    .single();

  if (error) throw error;
  return data as unknown as Lead;
}

export async function updateLeadSalesFields(input: {
  id: string;
  leadStatus: LeadStatus;
  internalNotes?: string | null;
  nextFollowUpAt?: string | null;
  leadScore?: number | null;
  scoreReasons?: string[] | null;
}) {
  const patch: LeadUpdate = {
    lead_status: input.leadStatus,
    internal_notes: input.internalNotes,
    next_follow_up_at: input.nextFollowUpAt,
    lead_score: input.leadScore,
    score_reasons: input.scoreReasons ?? [],
  };

  if (!hasSupabaseAdminConfig) {
    return updateDemoLead(input.id, patch);
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .update(patch)
    .eq("id", input.id)
    .select(leadSelect)
    .single();

  if (error) throw error;
  return data as unknown as Lead;
}

export async function appendLeadContactAttempt(input: {
  id: string;
  channel: string;
  message: string;
  nextFollowUpAt?: string | null;
}) {
  const lead = await getLeadById(input.id);
  if (!lead) throw new Error("Lead not found.");

  const now = new Date().toISOString();
  const entry = `${formatShortDate(now)} ${input.channel}: ${input.message}`;
  const contactHistory = [...(lead.contact_history ?? []), entry];
  const internalNotes = [lead.internal_notes, entry].filter(Boolean).join("\n");

  const patch: LeadUpdate = {
    lead_status: "contacted",
    internal_notes: internalNotes,
    last_contacted_at: now,
    next_follow_up_at: input.nextFollowUpAt ?? lead.next_follow_up_at ?? null,
    contact_history: contactHistory,
  };

  if (!hasSupabaseAdminConfig) {
    return updateDemoLead(input.id, patch);
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .update(patch)
    .eq("id", input.id)
    .select(leadSelect)
    .single();

  if (error) throw error;
  return data as unknown as Lead;
}

export async function generateLeadDemo(input: {
  id: string;
  theme?: DemoTheme | null;
  status?: DemoStatus;
}) {
  const lead = await getLeadById(input.id);
  if (!lead) throw new Error("Lead not found.");

  const patch: LeadUpdate = {
    demo_status: input.status ?? "generated",
    demo_theme:
      input.theme ??
      inferDemoTheme({
        searchQuery: lead.search_query,
        manualVendorType: lead.manual_vendor_type,
        scoreReasons: lead.score_reasons,
      }),
    demo_generated_at: new Date().toISOString(),
  };

  if (!hasSupabaseAdminConfig) {
    return updateDemoLead(input.id, patch);
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("leads")
    .update(patch)
    .eq("id", input.id)
    .select(leadSelect)
    .single();

  if (error) throw error;
  return data as unknown as Lead;
}

export async function convertLeadToMerchant(input: {
  leadId: string;
  businessName: string;
  publicDescription: string;
  ownerEmail?: string | null;
  phone?: string | null;
  city?: string | null;
  serviceArea?: string | null;
  plan?: "starter" | "growth" | "pro";
}) {
  const lead = await getLeadById(input.leadId);
  if (!lead) throw new Error("Lead not found.");

  const merchant = {
    lead_id: lead.id,
    slug: slugify(input.businessName),
    business_name: input.businessName,
    public_description: input.publicDescription,
    phone: input.phone || null,
    email: input.ownerEmail || null,
    city: input.city || lead.city_bucket,
    service_area: input.serviceArea || lead.city_bucket,
    google_place_id: lead.google_place_id,
    is_claimed: true,
    plan: input.plan ?? ("starter" as const),
    status: "draft" as const,
  };

  if (!hasSupabaseAdminConfig) {
    return {
      ...merchant,
      id: `local_merchant_${lead.id}`,
      created_at: new Date().toISOString(),
    };
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("merchants")
    .insert(merchant)
    .select("id,slug,business_name")
    .single();

  if (error) throw error;

  await supabase
    .from("leads")
    .update({ lead_status: "signed" })
    .eq("id", input.leadId);

  return data;
}

function updateDemoLead(id: string, patch: LeadUpdate) {
  const index = demoLeadStore.findIndex((lead) => lead.id === id);
  if (index < 0) throw new Error("Lead not found.");

  demoLeadStore[index] = {
    ...demoLeadStore[index],
    ...patch,
    demo_status: normalizeDemoStatus(patch.demo_status) ?? demoLeadStore[index].demo_status,
    demo_theme: normalizeDemoTheme(patch.demo_theme) ?? demoLeadStore[index].demo_theme,
  };

  return demoLeadStore[index];
}

function normalizeLeadDefaults(lead: LeadInsert): Lead {
  return {
    id: lead.id ?? `lead_${Date.now()}`,
    google_place_id: lead.google_place_id ?? null,
    source: lead.source ?? "google_places_text_search",
    city_bucket: lead.city_bucket,
    search_query: lead.search_query,
    lead_status: (lead.lead_status ?? "new") as LeadStatus,
    internal_notes: lead.internal_notes ?? null,
    last_contacted_at: lead.last_contacted_at ?? null,
    next_follow_up_at: lead.next_follow_up_at ?? null,
    lead_score: lead.lead_score ?? null,
    score_reasons: lead.score_reasons ?? [],
    contact_history: lead.contact_history ?? [],
    manual_business_name: lead.manual_business_name ?? null,
    manual_location_label: lead.manual_location_label ?? null,
    manual_phone: lead.manual_phone ?? null,
    manual_instagram_url: lead.manual_instagram_url ?? null,
    manual_contact_hint: lead.manual_contact_hint ?? null,
    manual_vendor_type: lead.manual_vendor_type ?? null,
    manual_latitude: lead.manual_latitude ?? null,
    manual_longitude: lead.manual_longitude ?? null,
    demo_status: normalizeDemoStatus(lead.demo_status) ?? "not_started",
    demo_theme: normalizeDemoTheme(lead.demo_theme) ?? "taco_truck",
    demo_generated_at: lead.demo_generated_at ?? null,
    created_at: lead.created_at ?? new Date().toISOString(),
  };
}

function normalizeDemoStatus(status: string | undefined | null) {
  if (
    status === "not_started" ||
    status === "generated" ||
    status === "reviewed" ||
    status === "ready_to_show"
  ) {
    return status satisfies DemoStatus;
  }
  return null;
}

function normalizeDemoTheme(theme: string | undefined | null) {
  if (
    theme === "late_night_stand" ||
    theme === "birria_specialist" ||
    theme === "taco_truck" ||
    theme === "family_taqueria" ||
    theme === "catering_taquero" ||
    theme === "tijuana_style"
  ) {
    return theme satisfies DemoTheme;
  }
  return null;
}

function sortNewest(a: Lead, b: Lead) {
  return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
}

function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}
