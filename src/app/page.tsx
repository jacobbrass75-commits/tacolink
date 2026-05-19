import Link from "next/link";
import Image from "next/image";
import {
  BarChart3,
  ChefHat,
  Languages,
  QrCode,
  Search,
  Send,
  Sparkles,
  Store,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/layout/section";
import { MerchantCard } from "@/components/merchant/merchant-card";
import { merchants } from "@/lib/merchants";
import { cn } from "@/lib/utils";

const vendorFeatures = [
  {
    icon: Store,
    title: "Mobile microsite",
    text: "A clean bilingual profile with call, directions, ordering, and catering prompts.",
  },
  {
    icon: QrCode,
    title: "QR menu kit",
    text: "Counter QR, menu QR, catering QR, and review QR assets vendors can print.",
  },
  {
    icon: Send,
    title: "Catering engine",
    text: "Structured event forms for date, guests, location, budget, and callback details.",
  },
  {
    icon: BarChart3,
    title: "Monthly growth",
    text: "Analytics, menu updates, promo pages, SMS list setup, and review workflows.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1800&q=85"
            alt="Fresh tacos on a tray"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-42"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/35" />
        </div>
        <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl content-center gap-8 px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-7">
            <Badge tone="amber" className="bg-amber-300 text-neutral-950">
              San Gabriel Valley only
            </Badge>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-normal sm:text-6xl lg:text-7xl">
                TacoTech LA
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-neutral-100 sm:text-xl">
                A mobile-first SGV taco guide and vendor growth system for
                menus, QR ordering, catering leads, and repeat customers.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sgv"
                className={cn(buttonVariants({ size: "lg" }), "bg-white text-neutral-950 hover:bg-amber-100")}
              >
                <Search className="h-5 w-5" aria-hidden="true" />
                Explore SGV tacos
              </Link>
              <Link
                href="/claim"
                className={cn(
                  buttonVariants({ size: "lg", variant: "secondary" }),
                  "bg-transparent text-white ring-white/30 hover:bg-white/10",
                )}
              >
                <ChefHat className="h-5 w-5" aria-hidden="true" />
                Vendor claim form
              </Link>
            </div>
          </div>
          <div className="grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["17", "SGV city buckets"],
              ["3", "claimed seed spots"],
              ["2", "language surfaces"],
              ["0", "scraped Google records"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur"
              >
                <div className="text-3xl font-semibold">{value}</div>
                <div className="mt-1 text-sm text-neutral-200">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <Badge tone="red">Directory as lead magnet</Badge>
          <h2 className="text-3xl font-semibold tracking-normal text-neutral-950">
            Fans find tacos. Vendors get a sales system.
          </h2>
          <p className="text-base leading-7 text-neutral-700">
            Public pages only use merchant-approved profiles. Internal lead
            prospecting stores Google place IDs and fetches display details live
            with attribution.
          </p>
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <Languages className="h-4 w-4" aria-hidden="true" />
            English and Spanish surfaces are built into the first pass.
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {vendorFeatures.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="h-5 w-5 text-red-700" aria-hidden="true" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-neutral-600">{feature.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-white">
        <Section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge tone="green">Merchant-approved data</Badge>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
                Featured SGV taco spots
              </h2>
            </div>
            <Link href="/sgv" className={cn(buttonVariants({ variant: "secondary" }))}>
              View full guide
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {merchants.map((merchant) => (
              <MerchantCard key={merchant.id} merchant={merchant} />
            ))}
          </div>
        </Section>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Starter", "$149/mo", "Website, QR menu, click-to-call, basic analytics."],
            ["Growth", "$299/mo", "Ordering form, catering requests, SMS setup, promos."],
            ["Pro", "$499+/mo", "GBP management, review drafts, reports, loyalty offers."],
          ].map(([plan, price, text]) => (
            <Card key={plan} className="border-neutral-300">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <CardTitle>{plan}</CardTitle>
                </div>
                <p className="text-3xl font-semibold tracking-normal text-neutral-950">
                  {price}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-neutral-600">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
