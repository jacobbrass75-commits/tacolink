import Link from "next/link";
import {
  ArrowUpRight,
  BadgeDollarSign,
  CalendarCheck,
  Images,
  MessageSquareText,
  QrCode,
  Settings2,
  ShoppingBag,
} from "lucide-react";
import { QRCodePanel } from "@/components/vendor/qr-code-panel";
import { PlanBadge } from "@/components/vendor/plan-gate";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { merchants } from "@/lib/merchants";
import { cn } from "@/lib/utils";

const merchant = merchants[0];

const stats = [
  { label: "Profile views", value: "1,248", icon: ArrowUpRight },
  { label: "QR scans", value: "413", icon: QrCode },
  { label: "Order clicks", value: "86", icon: ShoppingBag },
  { label: "Catering leads", value: "12", icon: CalendarCheck },
];

export default function VendorDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="green">Growth plan preview</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            {merchant.businessName} dashboard
          </h1>
          <p className="mt-1 text-sm leading-6 text-neutral-600">
            Manage the website, QR menu, ordering prompts, and catering pipeline.
          </p>
          <div className="mt-3">
            <PlanBadge planId={merchant.plan} />
          </div>
        </div>
        <Link href="/vendor/profile" className={cn(buttonVariants())}>
          Edit profile
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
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

      <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageSquareText className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <CardTitle>This week&apos;s promo</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-sm font-semibold text-neutral-950">
                Tonight only / Solo hoy
              </p>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                3 tacos + agua fresca special. Text TACOS to join weekly
                specials and catering drops.
              </p>
            </div>
          </CardContent>
        </Card>
        <QRCodePanel initialUrl={`http://localhost:3000/spot/${merchant.slug}`} />
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          {
            href: "/vendor/profile",
            label: "Profile",
            text: "Business copy, ordering links, catering settings.",
            icon: Settings2,
          },
          {
            href: "/vendor/menu",
            label: "Menu",
            text: "Bilingual items, prices, categories, QR menu.",
            icon: QrCode,
          },
          {
            href: "/vendor/photos",
            label: "Photos",
            text: "Hero image, menu photos, launch kit assets.",
            icon: Images,
          },
          {
            href: "/vendor/billing",
            label: "Billing",
            text: "Stripe checkout, portal, invoices, and plan access.",
            icon: BadgeDollarSign,
          },
          {
            href: "/vendor/preview",
            label: "Preview",
            text: "Public microsite and shareable QR links.",
            icon: ArrowUpRight,
          },
        ].map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
              <CardHeader>
                <item.icon className="h-5 w-5 text-red-700" aria-hidden="true" />
                <CardTitle>{item.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-neutral-600">{item.text}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
