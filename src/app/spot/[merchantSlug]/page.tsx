import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CalendarCheck,
  Download,
  ExternalLink,
  Map as MapIcon,
  Phone,
  QrCode,
  ShoppingBag,
} from "lucide-react";
import { CateringForm } from "@/components/merchant/catering-form";
import { QRCodePanel } from "@/components/vendor/qr-code-panel";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { getMerchantBySlug, merchants } from "@/lib/merchants";
import { formatCurrency, cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ merchantSlug: string }>;
};

export function generateStaticParams() {
  return merchants.map((merchant) => ({ merchantSlug: merchant.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { merchantSlug } = await params;
  const merchant = getMerchantBySlug(merchantSlug);
  if (!merchant) return {};

  return {
    title: merchant.businessName,
    description: merchant.publicDescription,
  };
}

export default async function SpotPage({ params }: PageProps) {
  const { merchantSlug } = await params;
  const merchant = getMerchantBySlug(merchantSlug);
  if (!merchant) notFound();

  const groupedMenu = merchant.menu.reduce(
    (groups, item) => {
      const current = groups.get(item.category) ?? [];
      current.push(item);
      groups.set(item.category, current);
      return groups;
    },
    new Map<string, typeof merchant.menu>(),
  );

  return (
    <>
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={merchant.heroImageUrl}
            alt={`${merchant.businessName} hero tacos`}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/20" />
        </div>
        <Section className="relative grid min-h-[68svh] content-end py-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap gap-2">
              <Badge tone="amber" className="bg-amber-300 text-neutral-950">
                {merchant.city}
              </Badge>
              {merchant.hasCatering ? (
                <Badge tone="green">Catering / Eventos</Badge>
              ) : null}
            </div>
            <h1 className="text-5xl font-semibold tracking-normal sm:text-6xl">
              {merchant.businessName}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-neutral-100">
              {merchant.publicDescription}
            </p>
            <p className="max-w-2xl text-base leading-7 text-neutral-200">
              {merchant.publicDescriptionEs}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href={merchant.orderUrl}
                className={cn(buttonVariants({ size: "lg" }), "bg-white text-neutral-950 hover:bg-amber-100")}
              >
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                Order now / Ordenar ahora
              </Link>
              <a
                href={`tel:${merchant.phone}`}
                className={cn(
                  buttonVariants({ size: "lg", variant: "secondary" }),
                  "bg-transparent text-white ring-white/30 hover:bg-white/10",
                )}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call / Llamar
              </a>
              <a
                href={merchant.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ size: "lg", variant: "secondary" }),
                  "bg-transparent text-white ring-white/30 hover:bg-white/10",
                )}
              >
                <MapIcon className="h-5 w-5" aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>
        </Section>
      </section>

      <Section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div id="order" className="space-y-8">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <QrCode className="h-5 w-5 text-red-700" aria-hidden="true" />
              <h2 className="text-3xl font-semibold tracking-normal text-neutral-950">
                Menu / Menu
              </h2>
            </div>
            <div className="space-y-6">
              {Array.from(groupedMenu.entries()).map(([category, items]) => (
                <div
                  key={category}
                  className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold tracking-normal text-neutral-950">
                    {category}
                  </h3>
                  <div className="mt-3 divide-y divide-neutral-100">
                    {items.map((item) => (
                      <div key={item.id} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto]">
                        <div>
                          <p className="font-semibold text-neutral-950">{item.name}</p>
                          <p className="text-sm font-medium text-neutral-600">
                            {item.nameEs}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-neutral-600">
                            {item.description}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-neutral-500">
                            {item.descriptionEs}
                          </p>
                        </div>
                        <p className="font-semibold text-neutral-950">
                          {formatCurrency(item.price)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-3xl font-semibold tracking-normal text-neutral-950">
              Photos
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {merchant.photos.map((photo) => (
                <Image
                  key={photo}
                  src={photo}
                  alt={`${merchant.businessName} food photo`}
                  width={600}
                  height={450}
                  sizes="(min-width: 640px) 30vw, 100vw"
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
              ))}
            </div>
          </div>

          <CateringForm merchant={merchant} />
        </div>

        <aside className="space-y-5">
          <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold tracking-normal text-neutral-950">
              Hours
            </h2>
            <div className="mt-3 divide-y divide-neutral-100">
              {merchant.hours.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 py-3 text-sm">
                  <span className="font-medium text-neutral-950">{row.label}</span>
                  <span className="text-right text-neutral-600">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold tracking-normal text-neutral-950">
              Vendor tools
            </h2>
            <div className="mt-3 grid gap-3">
              <a
                href={`/api/qr?url=${encodeURIComponent(`http://localhost:3000/spot/${merchant.slug}`)}`}
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                QR menu download
              </a>
              <Link
                href="/claim"
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Claim this business
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold tracking-normal text-neutral-950">
              Social and map
            </h2>
            <div className="mt-3 grid gap-2 text-sm">
              {merchant.instagramUrl ? (
                <a
                  className="flex items-center gap-2 text-neutral-700 underline underline-offset-4"
                  href={merchant.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {merchant.tiktokUrl ? (
                <a
                  className="flex items-center gap-2 text-neutral-700 underline underline-offset-4"
                  href={merchant.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  TikTok
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              <a
                className="flex items-center gap-2 text-neutral-700 underline underline-offset-4"
                href={merchant.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Google Maps directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <QRCodePanel
            title="QR menu"
            initialUrl={`http://localhost:3000/spot/${merchant.slug}`}
          />
          <p className="text-center text-xs text-neutral-500">
            Powered by TacoTech LA
          </p>
        </aside>
      </Section>
    </>
  );
}
