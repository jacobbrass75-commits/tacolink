import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MerchantCard } from "@/components/merchant/merchant-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { getMerchantsByCity } from "@/lib/merchants";
import { getCityBySlug, cityBuckets } from "@/lib/sgv";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cityBuckets.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};

  return {
    title: `${city.name} Taco Guide`,
    description: `${city.headline}: merchant-approved taco spots, menus, late-night filters, and catering-ready SGV vendors.`,
  };
}

export default async function CityPage({ params }: PageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  const merchants = getMerchantsByCity(slug);

  return (
    <>
      <section className="bg-white">
        <Section className="grid gap-6 py-12 lg:grid-cols-[1fr_280px] lg:items-end">
          <div className="space-y-4">
            <Badge tone="red">{city.name}</Badge>
            <h1 className="text-4xl font-semibold tracking-normal text-neutral-950 sm:text-5xl">
              {city.headline}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-neutral-700">
              {city.intro} Profiles here come from merchant-approved data, not
              copied third-party listings.
            </p>
          </div>
          <Link href="/sgv" className={cn(buttonVariants({ variant: "secondary" }))}>
            Back to SGV guide
          </Link>
        </Section>
      </section>

      <Section>
        {merchants.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {merchants.map((merchant) => (
              <MerchantCard key={merchant.id} merchant={merchant} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center">
            <h2 className="text-xl font-semibold tracking-normal text-neutral-950">
              Claimed profiles are coming to {city.name}.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-neutral-600">
              Internal prospecting can find vendors live through Google Places,
              but public city pages stay merchant-approved.
            </p>
            <Link
              href="/claim"
              className={cn(buttonVariants({ variant: "default" }), "mt-5")}
            >
              Claim a taco business
            </Link>
          </div>
        )}
      </Section>
    </>
  );
}
