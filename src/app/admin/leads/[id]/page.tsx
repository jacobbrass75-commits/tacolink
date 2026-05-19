import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
} from "lucide-react";
import {
  contactOwnerAction,
  convertLeadAction,
  generateDemoAction,
  updateLeadAction,
} from "@/app/admin/leads/actions";
import { GoogleAttribution } from "@/components/google/google-attribution";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getLeadDisplayProfile } from "@/lib/lead-display";
import { getLeadById } from "@/lib/leads";
import { demoThemeLabels, type DemoTheme } from "@/lib/prospecting";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const statuses = [
  "new",
  "reviewed",
  "contacted",
  "interested",
  "signed",
  "rejected",
] as const;

const demoThemes = Object.keys(demoThemeLabels) as DemoTheme[];

export default async function AdminLeadDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const resolvedSearchParams = await searchParams;
  const lead = await getLeadById(id);
  if (!lead) notFound();

  const profile = await getLeadDisplayProfile(lead);
  const place = profile.place;

  return (
    <div className="space-y-6">
      <Link
        href="/admin/leads"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to map
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone={lead.source === "manual" ? "amber" : "red"}>
            {lead.source === "manual" ? "Manual lead" : "Google-sourced lead"}
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            {profile.title}
          </h1>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-neutral-600">
            Click a pin, review the prospect, contact the owner, and generate a
            private sales demo. Public merchant content is created later from
            manual or merchant-approved data.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {lead.demo_status !== "not_started" ? (
            <Link
              href={`/admin/leads/${lead.id}/demo`}
              className={cn(buttonVariants({ variant: "secondary" }))}
            >
              View demo
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
          <form action={generateDemoAction}>
            <input type="hidden" name="id" value={lead.id} />
            <input type="hidden" name="demo_theme" value={lead.demo_theme} />
            <button className={cn(buttonVariants())} type="submit">
              Generate demo
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <StatusBanner params={resolvedSearchParams} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Badge tone={profile.attributionRequired ? "red" : "amber"}>
                  {profile.sourceLabel}
                </Badge>
                <CardTitle className="mt-3 text-2xl">{profile.title}</CardTitle>
              </div>
              {profile.usingMockData ? <Badge tone="amber">Mock preview</Badge> : null}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 text-sm text-neutral-700">
              <p>{profile.subtitle}</p>
              {profile.error ? (
                <p className="rounded-md bg-red-50 px-3 py-2 font-medium text-red-900">
                  {profile.error}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-3">
                {typeof lead.lead_score === "number" ? (
                  <span className="flex items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 font-medium text-emerald-900">
                    Lead score {lead.lead_score}
                  </span>
                ) : null}
                {place?.rating ? (
                  <span className="flex items-center gap-2 rounded-md bg-amber-50 px-3 py-2 font-medium text-amber-900">
                    <Star className="h-4 w-4" aria-hidden="true" />
                    {place.rating} ({place.userRatingCount ?? 0})
                  </span>
                ) : null}
                {profile.phone ? (
                  <span className="flex items-center gap-2 rounded-md bg-neutral-100 px-3 py-2 font-medium text-neutral-800">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {profile.phone}
                  </span>
                ) : null}
              </div>
              {place?.currentOpeningHours?.weekdayDescriptions?.length ? (
                <div>
                  <h3 className="mb-2 font-semibold text-neutral-950">Live hours</h3>
                  <div className="grid gap-1">
                    {place.currentOpeningHours.weekdayDescriptions.map((row) => (
                      <p key={row}>{row}</p>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="flex flex-wrap gap-2">
                {profile.mapsUrl ? (
                  <a
                    href={profile.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "secondary" }))}
                  >
                    Open map
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {profile.website ? (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "secondary" }))}
                  >
                    Website
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {lead.manual_instagram_url ? (
                  <a
                    href={lead.manual_instagram_url}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "secondary" }))}
                  >
                    Instagram
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
              {profile.attributionRequired ? <GoogleAttribution /> : null}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <CardTitle>Stored lead record</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-3 text-sm">
              {[
                ["Lead ID", lead.id],
                ["Google place ID", lead.google_place_id ?? "Manual lead"],
                ["Source", lead.source],
                ["City bucket", lead.city_bucket],
                ["Search query", lead.search_query],
                ["Status", lead.lead_status],
                ["Demo status", lead.demo_status.replaceAll("_", " ")],
                ["Demo theme", demoThemeLabels[lead.demo_theme]],
                ["Last contacted", lead.last_contacted_at ?? "Not contacted"],
                [
                  "Next follow-up",
                  lead.next_follow_up_at
                    ? formatDisplayDate(lead.next_follow_up_at)
                    : "Not scheduled",
                ],
                [
                  "Score reasons",
                  lead.score_reasons?.length
                    ? lead.score_reasons.join(", ")
                    : "No reasons yet",
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-semibold text-neutral-950">{label}</dt>
                  <dd className="mt-1 break-words text-neutral-600">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Card>
          <CardHeader>
            <CardTitle>Sales notes and scoring</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={updateLeadAction} className="grid gap-4">
              <input type="hidden" name="id" value={lead.id} />
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="lead_status">Status</Label>
                  <select
                    id="lead_status"
                    name="lead_status"
                    defaultValue={lead.lead_status}
                    className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead_score">Lead score</Label>
                  <Input
                    id="lead_score"
                    name="lead_score"
                    type="number"
                    min="0"
                    max="100"
                    defaultValue={lead.lead_score ?? 50}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="next_follow_up_at">Next follow-up</Label>
                  <Input
                    id="next_follow_up_at"
                    name="next_follow_up_at"
                    type="datetime-local"
                    defaultValue={
                      lead.next_follow_up_at
                        ? toDateTimeLocal(lead.next_follow_up_at)
                        : ""
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="score_reasons">Score reasons</Label>
                <Textarea
                  id="score_reasons"
                  name="score_reasons"
                  defaultValue={lead.score_reasons?.join("\n") ?? ""}
                  placeholder="No website&#10;Catering potential&#10;Owner contact found"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="internal_notes">Internal notes</Label>
                <Textarea
                  id="internal_notes"
                  name="internal_notes"
                  defaultValue={lead.internal_notes ?? ""}
                />
              </div>
              <button className={cn(buttonVariants(), "w-fit")} type="submit">
                Save CRM fields
              </button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Send className="h-5 w-5 text-red-700" aria-hidden="true" />
                <CardTitle>Contact Owner</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <form action={contactOwnerAction} className="grid gap-4">
                <input type="hidden" name="id" value={lead.id} />
                <div className="space-y-2">
                  <Label htmlFor="channel">Channel</Label>
                  <select
                    id="channel"
                    name="channel"
                    defaultValue="owner research"
                    className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                  >
                    <option value="owner research">Owner research</option>
                    <option value="phone call">Phone call</option>
                    <option value="in-person visit">In-person visit</option>
                    <option value="instagram dm">Instagram DM</option>
                    <option value="text message">Text message</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Contact note</Label>
                  <Textarea
                    id="message"
                    name="message"
                    defaultValue={defaultOutreachCopy(profile.title)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner_next_follow_up_at">Next follow-up</Label>
                  <Input
                    id="owner_next_follow_up_at"
                    name="next_follow_up_at"
                    type="datetime-local"
                    defaultValue={
                      lead.next_follow_up_at
                        ? toDateTimeLocal(lead.next_follow_up_at)
                        : ""
                    }
                  />
                </div>
                <button className={cn(buttonVariants({ variant: "accent" }))} type="submit">
                  Log contact attempt
                </button>
              </form>
              <div className="mt-5 grid gap-3 text-sm leading-6 text-neutral-700">
                <p className="font-semibold text-neutral-950">Owner-finding checklist</p>
                <p>Call the visible number and ask for the owner or manager.</p>
                <p>Visit the stand during prep or slower hours and check signage.</p>
                <p>Check Instagram bio/contact links manually; do not scrape.</p>
                <p>Ask who handles catering, menu updates, or online orders.</p>
              </div>
              <div className="mt-5 rounded-md bg-neutral-50 p-3 text-xs leading-5 text-neutral-700">
                <p className="font-semibold text-neutral-950">Spanish angle</p>
                <p>
                  Hola, ayudo a taqueros a recibir más pedidos y eventos con una
                  página bilingüe, menú QR, pedidos por enlace y formulario de
                  catering. Le puedo enseñar un demo rápido.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact history</CardTitle>
            </CardHeader>
            <CardContent>
              {lead.contact_history?.length ? (
                <div className="grid gap-2 text-sm text-neutral-700">
                  {lead.contact_history.map((entry) => (
                    <p key={entry} className="rounded-md bg-neutral-50 p-3">
                      {entry}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-600">No contact attempts yet.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-red-700" aria-hidden="true" />
              <CardTitle>Private demo kit</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form action={generateDemoAction} className="grid gap-4">
              <input type="hidden" name="id" value={lead.id} />
              <div className="space-y-2">
                <Label htmlFor="demo_theme">Theme option</Label>
                <select
                  id="demo_theme"
                  name="demo_theme"
                  defaultValue={lead.demo_theme}
                  className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                >
                  {demoThemes.map((theme) => (
                    <option key={theme} value={theme}>
                      {demoThemeLabels[theme]}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-sm leading-6 text-neutral-700">
                Generates a private sales preview with mobile website, QR menu,
                ordering concept, catering form, review QR prompt, SMS signup,
                and analytics mockup.
              </p>
              <button className={cn(buttonVariants(), "w-fit")} type="submit">
                Generate or refresh demo
              </button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Store className="h-5 w-5 text-red-700" aria-hidden="true" />
              <CardTitle>Convert to merchant later</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form action={convertLeadAction} className="grid gap-4">
              <input type="hidden" name="lead_id" value={lead.id} />
              <p className="text-sm leading-6 text-neutral-700">
                Enter vendor-approved details only. This creates the permanent
                merchant profile without copying live Google display data.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="business_name">Business name</Label>
                  <Input
                    id="business_name"
                    name="business_name"
                    defaultValue={lead.manual_business_name ?? ""}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner_email">Owner email</Label>
                  <Input id="owner_email" name="owner_email" type="email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" defaultValue={lead.manual_phone ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" defaultValue={lead.city_bucket} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plan">Plan</Label>
                  <select
                    id="plan"
                    name="plan"
                    defaultValue="starter"
                    className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                  >
                    <option value="starter">Starter</option>
                    <option value="growth">Growth</option>
                    <option value="pro">Pro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service_area">Service area</Label>
                  <Input
                    id="service_area"
                    name="service_area"
                    defaultValue={lead.city_bucket}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="public_description">Approved public description</Label>
                <Textarea
                  id="public_description"
                  name="public_description"
                  required
                  placeholder="Merchant-approved description for the public microsite."
                />
              </div>
              <button className={cn(buttonVariants({ variant: "secondary" }), "w-fit")} type="submit">
                Convert after sale
              </button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatusBanner({
  params,
}: {
  params: Record<string, string | string[] | undefined>;
}) {
  if (params.saved) {
    return (
      <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
        Lead sales fields saved.
      </div>
    );
  }
  if (params.contacted) {
    return (
      <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
        Contact attempt logged.
      </div>
    );
  }
  if (params.manual) {
    return (
      <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
        Manual lead added.
      </div>
    );
  }
  if (params.error) {
    return (
      <div className="rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
        Could not complete action: {String(params.error).replaceAll("_", " ")}.
      </div>
    );
  }
  return null;
}

function toDateTimeLocal(value: string) {
  const date = new Date(value);
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}

function formatDisplayDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function defaultOutreachCopy(name: string) {
  return `Hi, I help taco stands and trucks turn online attention into more orders and catering requests with a bilingual website, QR menu, ordering link, catering form, and monthly updates. I made a quick private demo for ${name} and can show it in a few minutes.`;
}
