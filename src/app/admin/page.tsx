import Link from "next/link";
import {
  ArrowUpRight,
  BadgeDollarSign,
  ClipboardList,
  MapPinned,
  Radar,
  Store,
} from "lucide-react";
import { ProspectMap, type ProspectMapPin } from "@/components/admin/prospect-map";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLeadDisplayProfile } from "@/lib/lead-display";
import { listLeads } from "@/lib/leads";
import { merchants } from "@/lib/merchants";
import { cn } from "@/lib/utils";

export default async function AdminPage() {
  const leads = await listLeads();
  const profiles = await Promise.all(leads.slice(0, 18).map(getLeadDisplayProfile));
  const pins: ProspectMapPin[] = leads.slice(0, 18).map((lead, index) => ({
    id: lead.id,
    href: `/admin/leads/${lead.id}`,
    label: profiles[index]?.title ?? lead.city_bucket,
    city: lead.city_bucket,
    status: lead.lead_status,
    demoStatus: lead.demo_status,
    source: lead.source,
    latitude: profiles[index]?.location.latitude ?? 34.0522,
    longitude: profiles[index]?.location.longitude ?? -118.2437,
  }));
  const summary = getSummary(leads);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="red">Sales operating system</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            Find LA taco stands. Build the demo. Contact the owner.
          </h1>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-neutral-600">
            The admin home is now the salesperson workspace: map leads, scan new
            city/query combinations, add field finds manually, and turn strong
            prospects into private demo kits.
          </p>
        </div>
        <Link href="/admin/leads" className={cn(buttonVariants())}>
          Open lead map
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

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

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <ProspectMap pins={pins} />
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s route</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {leads.slice(0, 5).map((lead) => (
                  <Link
                    key={lead.id}
                    href={`/admin/leads/${lead.id}`}
                    className="rounded-md border border-neutral-200 p-3 text-sm hover:bg-neutral-50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-neutral-950">
                        {lead.manual_business_name ?? lead.city_bucket}
                      </span>
                      <Badge tone={lead.source === "manual" ? "amber" : "red"}>
                        {lead.source === "manual" ? "Manual" : "Google ID"}
                      </Badge>
                    </div>
                    <p className="mt-1 line-clamp-2 text-neutral-600">
                      {lead.search_query}
                    </p>
                    <p className="mt-2 text-xs font-medium capitalize text-neutral-500">
                      {lead.lead_status} · demo {lead.demo_status.replaceAll("_", " ")}
                    </p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Compliance line</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 text-sm leading-6 text-neutral-700">
                <p>
                  Google-sourced leads store only place ID and internal sales
                  fields. Live details are fetched server-side for review.
                </p>
                <p>
                  Manual leads can store salesperson-entered names, locations,
                  contact hints, and notes because they are not copied Google
                  profile data.
                </p>
                <p>
                  Public pages remain merchant-approved only; generated demos
                  stay private until a vendor buys or approves the content.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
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
    { label: "Mapped leads", value: String(leads.length), icon: MapPinned },
    {
      label: "Reviewed",
      value: String(leads.filter((lead) => lead.lead_status !== "new").length),
      icon: ClipboardList,
    },
    { label: "Demos ready", value: String(demosReady), icon: Radar },
    { label: "Follow-ups due", value: String(followUpsDue), icon: BadgeDollarSign },
    { label: "Claimed merchants", value: String(merchants.length), icon: Store },
  ].slice(0, 4);
}
