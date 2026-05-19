import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  MapPinPlus,
  Radar,
  Route,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import {
  createManualLeadAction,
  scanLeadsAction,
  scanSmallBatchAction,
} from "@/app/admin/leads/actions";
import { ProspectMap, type ProspectMapPin } from "@/components/admin/prospect-map";
import { GoogleAttribution } from "@/components/google/google-attribution";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getLeadDisplayProfile } from "@/lib/lead-display";
import { listLeads, type LeadStatus } from "@/lib/leads";
import {
  makeProspectQuery,
  prospectCities,
  prospectQueryPatterns,
} from "@/lib/prospecting";
import { isPlacesConfigured } from "@/lib/google/places";
import { cn } from "@/lib/utils";

const statuses: LeadStatus[] = [
  "new",
  "reviewed",
  "contacted",
  "interested",
  "signed",
  "rejected",
];

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function AdminLeadsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const city = getString(params.city) || "El Monte";
  const leads = await listLeads();
  const profiles = await Promise.all(leads.map(getLeadDisplayProfile));
  const profileMap = new Map(leads.map((lead, index) => [lead.id, profiles[index]]));
  const pins: ProspectMapPin[] = leads.map((lead) => {
    const profile = profileMap.get(lead.id);
    return {
      id: lead.id,
      href: `/admin/leads/${lead.id}`,
      label: profile?.title ?? lead.city_bucket,
      city: lead.city_bucket,
      status: lead.lead_status,
      demoStatus: lead.demo_status,
      source: lead.source,
      latitude: profile?.location.latitude ?? 34.0522,
      longitude: profile?.location.longitude ?? -118.2437,
    };
  });
  const summary = getSummary(leads);
  const defaultQuery = makeProspectQuery("taco truck in {city} CA", city);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="red">Map-first sales CRM</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            Los Angeles taco stand and truck leads
          </h1>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-neutral-600">
            Scan city/query combinations, dedupe Google place IDs, add field
            finds manually, click a pin, contact the owner, and generate a
            private demo kit.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Google details stay live/attributed
        </div>
      </div>

      <StatusBanner params={params} />

      <div className="grid gap-4 md:grid-cols-4">
        {summary.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <stat.icon className="h-5 w-5 text-red-700" aria-hidden="true" />
              <CardTitle>{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-normal text-neutral-950">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
        <ProspectMap pins={pins} />

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ScanSearch className="h-5 w-5 text-red-700" aria-hidden="true" />
                <CardTitle>Scan for stands and trucks</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <form action={scanLeadsAction} className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City bucket</Label>
                  <select
                    id="city"
                    name="city"
                    defaultValue={city}
                    className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                  >
                    {prospectCities.map((option) => (
                      <option key={option.slug} value={option.name}>
                        {option.name} · {option.territory}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="query">Query</Label>
                  <Input id="query" name="query" defaultValue={defaultQuery} />
                </div>
                <div className="grid gap-2 text-xs text-neutral-600">
                  {prospectQueryPatterns.slice(0, 4).map((pattern) => (
                    <p key={pattern}>{makeProspectQuery(pattern, city)}</p>
                  ))}
                </div>
                <button className={cn(buttonVariants(), "w-full")} type="submit">
                  Scan and save leads
                </button>
              </form>
              <form action={scanSmallBatchAction} className="mt-3">
                <button
                  className={cn(buttonVariants({ variant: "secondary" }), "w-full")}
                  type="submit"
                >
                  Run small LA batch scan
                </button>
              </form>
              <div className="mt-4">
                <GoogleAttribution compact />
              </div>
              {!isPlacesConfigured() ? (
                <p className="mt-2 rounded-md bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                  GOOGLE_PLACES_API_KEY is missing, so scans use synthetic
                  fallback results and the same storage rules.
                </p>
              ) : null}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MapPinPlus className="h-5 w-5 text-red-700" aria-hidden="true" />
                <CardTitle>Add manual field lead</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <form action={createManualLeadAction} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="manual_business_name">Name or label</Label>
                    <Input
                      id="manual_business_name"
                      name="manual_business_name"
                      placeholder="Red tent by Whittier"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual_city">City</Label>
                    <select
                      id="manual_city"
                      name="city_bucket"
                      defaultValue="Boyle Heights"
                      className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                    >
                      {prospectCities.map((option) => (
                        <option key={option.slug} value={option.name}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manual_location_label">Location note</Label>
                  <Input
                    id="manual_location_label"
                    name="manual_location_label"
                    placeholder="Corner, parking lot, cross streets"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="manual_vendor_type">Vendor type</Label>
                    <select
                      id="manual_vendor_type"
                      name="manual_vendor_type"
                      defaultValue="taco truck"
                      className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                    >
                      <option value="taco stand">Taco stand</option>
                      <option value="taco truck">Taco truck</option>
                      <option value="pop-up">Pop-up</option>
                      <option value="instagram-only vendor">Instagram-only</option>
                      <option value="taquero catering">Taquero catering</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual_phone">Phone</Label>
                    <Input id="manual_phone" name="manual_phone" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="manual_latitude">Latitude</Label>
                    <Input id="manual_latitude" name="manual_latitude" placeholder="34.0239" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual_longitude">Longitude</Label>
                    <Input id="manual_longitude" name="manual_longitude" placeholder="-118.2051" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manual_instagram_url">Instagram</Label>
                  <Input
                    id="manual_instagram_url"
                    name="manual_instagram_url"
                    placeholder="https://instagram.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manual_contact_hint">Owner/contact hint</Label>
                  <Textarea
                    id="manual_contact_hint"
                    name="manual_contact_hint"
                    placeholder="Ask for owner after 7 PM; signage has a phone number."
                  />
                </div>
                <button className={cn(buttonVariants({ variant: "accent" }))} type="submit">
                  Add manual lead
                </button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle>Lead review list</CardTitle>
            <Link href="/admin" className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}>
              Map overview
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {leads.map((lead) => {
              const profile = profileMap.get(lead.id);
              return (
                <Link
                  key={lead.id}
                  href={`/admin/leads/${lead.id}`}
                  className="rounded-md border border-neutral-200 p-4 text-sm hover:bg-neutral-50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-neutral-950">
                        {profile?.title ?? lead.city_bucket}
                      </p>
                      <p className="mt-1 text-neutral-600">{profile?.subtitle}</p>
                    </div>
                    <Badge tone={lead.source === "manual" ? "amber" : "red"}>
                      {lead.source === "manual" ? "Manual" : "Google"}
                    </Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-neutral-100 px-2 py-1 text-xs font-semibold capitalize text-neutral-700">
                      {lead.lead_status}
                    </span>
                    <span className="rounded-full bg-cyan-50 px-2 py-1 text-xs font-semibold text-cyan-900">
                      demo {lead.demo_status.replaceAll("_", " ")}
                    </span>
                    {typeof lead.lead_score === "number" ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-800">
                        score {lead.lead_score}
                      </span>
                    ) : null}
                  </div>
                  {lead.next_follow_up_at ? (
                    <p className="mt-3 text-xs font-medium text-amber-800">
                      Follow up {formatLeadDate(lead.next_follow_up_at)}
                    </p>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-4 text-2xl font-semibold tracking-normal text-neutral-950">
          Simple pipeline
        </h2>
        <div className="grid gap-4 xl:grid-cols-6">
          {statuses.map((status) => {
            const columnLeads = leads.filter((lead) => lead.lead_status === status);

            return (
              <div
                key={status}
                className="min-h-48 rounded-lg border border-neutral-200 bg-white p-3 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold capitalize text-neutral-950">
                    {status}
                  </h3>
                  <Badge>{columnLeads.length}</Badge>
                </div>
                <div className="grid gap-3">
                  {columnLeads.map((lead) => (
                    <Link
                      key={lead.id}
                      href={`/admin/leads/${lead.id}`}
                      className="rounded-md border border-neutral-200 p-3 text-sm hover:bg-neutral-50"
                    >
                      <p className="font-semibold text-neutral-950">
                        {profileMap.get(lead.id)?.title ?? lead.city_bucket}
                      </p>
                      <p className="mt-1 line-clamp-2 text-neutral-600">
                        {lead.search_query}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatusBanner({
  params,
}: {
  params: Record<string, string | string[] | undefined>;
}) {
  const scanned = getString(params.scanned);
  const batchScanned = getString(params.batch_scanned);
  const error = getString(params.error);

  if (error) {
    return (
      <div className="rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
        Could not complete the action: {error.replaceAll("_", " ")}.
      </div>
    );
  }

  if (batchScanned) {
    return (
      <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
        Small LA batch scan saved or deduped {batchScanned} lead results.
      </div>
    );
  }

  if (scanned) {
    return (
      <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
        Scan saved or deduped {scanned} lead results.
      </div>
    );
  }

  return null;
}

function getString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function getSummary(leads: Awaited<ReturnType<typeof listLeads>>) {
  const demosReady = leads.filter((lead) =>
    ["generated", "reviewed", "ready_to_show"].includes(lead.demo_status),
  ).length;
  const followUpsDue = leads.filter((lead) => {
    if (!lead.next_follow_up_at) return false;
    return new Date(lead.next_follow_up_at).getTime() <= Date.now() + 7 * 86400_000;
  }).length;

  return [
    { label: "Found", value: String(leads.length), icon: Route },
    {
      label: "Reviewed",
      value: String(leads.filter((lead) => lead.lead_status !== "new").length),
      icon: ClipboardList,
    },
    { label: "Demos ready", value: String(demosReady), icon: Radar },
    { label: "Follow-ups due", value: String(followUpsDue), icon: ScanSearch },
  ];
}

function formatLeadDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}
