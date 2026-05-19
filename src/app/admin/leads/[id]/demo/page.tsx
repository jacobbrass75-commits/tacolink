import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  ExternalLink,
  MessageSquareText,
  QrCode,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
} from "lucide-react";
import { updateDemoStatusAction } from "@/app/admin/leads/actions";
import { GoogleAttribution } from "@/components/google/google-attribution";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { getLeadDisplayProfile } from "@/lib/lead-display";
import { getLeadById } from "@/lib/leads";
import {
  demoThemeLabels,
  demoThemeStyles,
  type DemoStatus,
  type DemoTheme,
} from "@/lib/prospecting";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const demoStatuses: DemoStatus[] = [
  "generated",
  "reviewed",
  "ready_to_show",
];
const demoThemes = Object.keys(demoThemeLabels) as DemoTheme[];

export default async function LeadDemoPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const resolvedSearchParams = await searchParams;
  const lead = await getLeadById(id);
  if (!lead) notFound();

  const profile = await getLeadDisplayProfile(lead);
  const theme = lead.demo_theme;
  const style = demoThemeStyles[theme];
  const photoName = profile.place?.photos?.[0]?.name;
  const photoUrl = photoName
    ? `/api/google/place-photo?name=${encodeURIComponent(photoName)}`
    : null;
  const menuItems = getDemoMenuItems(theme);

  return (
    <div className="space-y-6">
      <Link
        href={`/admin/leads/${lead.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to lead
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone="green">Private sales demo</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            {profile.title} demo kit
          </h1>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-neutral-600">
            Show the vendor what they could buy: mobile site, QR menu, ordering
            concept, catering lead form, review prompt, SMS signup, and simple
            reporting. Keep it private until they approve real content.
          </p>
        </div>
        <Link
          href={`/admin/leads/${lead.id}`}
          className={cn(buttonVariants({ variant: "secondary" }))}
        >
          Lead workspace
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {resolvedSearchParams.generated ? (
        <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          Demo generated. Review it, adjust the theme, then mark it ready to show.
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid gap-5 lg:grid-cols-[380px_minmax(0,1fr)]">
          <div className="mx-auto w-full max-w-[380px] rounded-[2rem] border-[10px] border-neutral-950 bg-neutral-950 shadow-2xl">
            <div className="overflow-hidden rounded-[1.25rem] bg-white">
              <div className={cn("relative min-h-72 bg-gradient-to-br text-white", style.surface)}>
                {photoUrl ? (
                  <Image
                    src={photoUrl}
                    alt=""
                    fill
                    sizes="360px"
                    className="object-cover opacity-50"
                    unoptimized
                  />
                ) : null}
                <div className="absolute inset-0 bg-neutral-950/35" />
                <div className="relative z-10 flex min-h-72 flex-col justify-between p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                      {demoThemeLabels[theme]}
                    </span>
                    <QrCode className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">TacoTech LA demo</p>
                    <h2 className="mt-2 text-3xl font-semibold tracking-normal">
                      {profile.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-white/85">
                      {style.headline}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="h-10 rounded-md bg-white text-sm font-semibold text-neutral-950">
                      Order now
                    </button>
                    <button className="h-10 rounded-md bg-white/15 text-sm font-semibold text-white ring-1 ring-white/35">
                      Catering
                    </button>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    Menu preview
                  </p>
                  <div className="mt-3 grid gap-3">
                    {menuItems.map((item) => (
                      <div key={item.name} className="flex justify-between gap-3">
                        <div>
                          <p className="font-semibold text-neutral-950">{item.name}</p>
                          <p className="text-xs leading-5 text-neutral-600">
                            {item.description}
                          </p>
                        </div>
                        <p className="font-semibold text-neutral-950">{item.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-md bg-neutral-100 p-3 text-sm text-neutral-700">
                  <p className="font-semibold text-neutral-950">Text TACOS</p>
                  <p>Weekly specials, catering dates, and new salsa drops.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <Card>
              <CardHeader>
                <CardTitle>What this demo sells</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-2">
                  {demoModules.map((module) => (
                    <div
                      key={module.title}
                      className="rounded-md border border-neutral-200 p-4"
                    >
                      <module.icon
                        className="h-5 w-5 text-red-700"
                        aria-hidden="true"
                      />
                      <p className="mt-3 font-semibold text-neutral-950">
                        {module.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-neutral-600">
                        {module.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Catering lead form concept</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 text-sm text-neutral-700 md:grid-cols-2">
                  {["Event date", "Guest count", "Location", "Taco bar or trays", "Budget", "Phone"].map(
                    (field) => (
                      <div
                        key={field}
                        className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2"
                      >
                        {field}
                      </div>
                    ),
                  )}
                </div>
                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  Pitch this as the high-value money path: parties, corporate
                  lunches, school events, weddings, and church events.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-red-700" aria-hidden="true" />
                <CardTitle>Demo controls</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <form action={updateDemoStatusAction} className="grid gap-4">
                <input type="hidden" name="id" value={lead.id} />
                <div className="space-y-2">
                  <Label htmlFor="demo_status">Demo status</Label>
                  <select
                    id="demo_status"
                    name="demo_status"
                    defaultValue={
                      lead.demo_status === "not_started"
                        ? "generated"
                        : lead.demo_status
                    }
                    className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                  >
                    {demoStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status.replaceAll("_", " ")}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="demo_theme">Theme</Label>
                  <select
                    id="demo_theme"
                    name="demo_theme"
                    defaultValue={lead.demo_theme}
                    className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                  >
                    {demoThemes.map((themeOption) => (
                      <option key={themeOption} value={themeOption}>
                        {demoThemeLabels[themeOption]}
                      </option>
                    ))}
                  </select>
                </div>
                <button className={cn(buttonVariants(), "w-fit")} type="submit">
                  Save demo status
                </button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sales angle</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 text-sm leading-6 text-neutral-700">
                <p className="font-semibold text-neutral-950">{style.headline}</p>
                <p>{style.pitch}</p>
                <p>
                  Offer: bilingual site, QR menu kit, ordering link, catering
                  form, review QR, SMS list, and monthly menu updates.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data boundary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 text-sm leading-6 text-neutral-700">
                <p>
                  This demo is private. Live Google details may appear here for
                  internal review only and should not become public merchant
                  content without approval.
                </p>
                {profile.attributionRequired ? <GoogleAttribution /> : null}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

const demoModules = [
  {
    title: "Mobile website",
    description: "A clean bilingual page with call, directions, order, and catering actions.",
    icon: Smartphone,
  },
  {
    title: "QR menu",
    description: "Counter, truck window, review, catering, and ordering QR concepts.",
    icon: QrCode,
  },
  {
    title: "Ordering link",
    description: "A simple online order path that can connect to Stripe, Square, or phone pickup.",
    icon: ShoppingBag,
  },
  {
    title: "Catering engine",
    description: "Date, headcount, location, budget, and service-style capture.",
    icon: CalendarDays,
  },
  {
    title: "Review prompt",
    description: "QR and response workflow to help turn good service into more trust.",
    icon: Star,
  },
  {
    title: "SMS list",
    description: "Text keyword concept for specials, weekend birria, and party bookings.",
    icon: MessageSquareText,
  },
  {
    title: "Analytics report",
    description: "Simple monthly story: visits, clicks, QR scans, calls, and catering leads.",
    icon: BarChart3,
  },
];

function getDemoMenuItems(theme: DemoTheme) {
  if (theme === "birria_specialist") {
    return [
      { name: "Quesabirria", description: "Cheese, consome, cilantro, onion", price: "$4.50" },
      { name: "Birria ramen", description: "Weekend special", price: "$12" },
      { name: "Party tray", description: "Feeds 8-10", price: "$85" },
    ];
  }
  if (theme === "catering_taquero") {
    return [
      { name: "Taco bar", description: "Asada, pastor, chicken, salsas", price: "Quote" },
      { name: "Tray pickup", description: "Rice, beans, tortillas", price: "$95+" },
      { name: "Aguas frescas", description: "Seasonal flavors", price: "$18" },
    ];
  }
  if (theme === "tijuana_style") {
    return [
      { name: "Adobada taco", description: "Trompo, salsa, guacamole", price: "$3" },
      { name: "Asada taco", description: "Charcoal-style, handmade tortilla", price: "$3.50" },
      { name: "Mulita", description: "Cheese, meat, salsa", price: "$6" },
    ];
  }
  return [
    { name: "Asada taco", description: "Cilantro, onion, salsa roja", price: "$3" },
    { name: "Al pastor taco", description: "Pineapple, salsa verde", price: "$3" },
    { name: "Family pack", description: "20 tacos, salsas, limes", price: "$55" },
  ];
}
