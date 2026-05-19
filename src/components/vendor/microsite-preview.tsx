import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarCheck, Eye, Phone, QrCode } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QRCodePanel } from "@/components/vendor/qr-code-panel";
import type { Merchant } from "@/lib/merchants";
import { cn } from "@/lib/utils";

export function MicrositePreview({ merchant }: { merchant: Merchant }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="green">Live microsite preview</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            Preview and launch kit
          </h1>
          <p className="mt-1 text-sm leading-6 text-neutral-600">
            Review the public page, QR links, and vendor sales assets before sharing.
          </p>
        </div>
        <Link href={`/spot/${merchant.slug}`} className={cn(buttonVariants())}>
          Open public page
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card>
          <CardContent className="p-0">
            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
              <div className="relative min-h-[420px]">
                <Image
                  src={merchant.heroImageUrl}
                  alt={`${merchant.businessName} preview`}
                  fill
                  priority
                  sizes="(min-width: 1280px) 60vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/55 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-8">
                  <Badge tone="amber" className="bg-amber-300 text-neutral-950">
                    {merchant.city}
                  </Badge>
                  <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                    {merchant.businessName}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-100 sm:text-base">
                    {merchant.publicDescription}
                  </p>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <span className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-neutral-950">
                      <QrCode className="h-4 w-4" aria-hidden="true" />
                      Order now / Ordenar
                    </span>
                    <span className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/35 px-4 text-sm font-semibold">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call / Llamar
                    </span>
                    {merchant.hasCatering ? (
                      <span className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 text-sm font-semibold">
                        <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                        Catering
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <aside className="space-y-5">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-red-700" aria-hidden="true" />
                <CardTitle>Launch checklist</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 text-sm text-neutral-700">
                {[
                  "Public profile approved",
                  "Bilingual menu reviewed",
                  "QR menu generated",
                  "Catering form active",
                  "Ordering link added",
                  "Monthly promo drafted",
                ].map((item) => (
                  <label key={item} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 rounded border-neutral-300"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>
          <QRCodePanel
            title="Shareable QR links"
            initialUrl={`http://localhost:3000/spot/${merchant.slug}`}
          />
        </aside>
      </div>
    </div>
  );
}
