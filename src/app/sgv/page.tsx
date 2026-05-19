import type { Metadata } from "next";
import Link from "next/link";
import { Filter, MapPin, Search } from "lucide-react";
import { MerchantCard } from "@/components/merchant/merchant-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section } from "@/components/layout/section";
import { cityBuckets } from "@/lib/sgv";
import { cuisineTags, filterMerchants, getCoverageCities } from "@/lib/merchants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Best Street Tacos in SGV",
  description:
    "A merchant-approved San Gabriel Valley taco guide for claimed taquerias, stands, pop-ups, and late-night spots.",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SGVPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const query = getString(params.q);
  const city = getString(params.city);
  const tag = getString(params.tag);
  const lateNight = getString(params.lateNight) === "true";
  const catering = getString(params.catering) === "true";
  const results = filterMerchants({ city, query, tag, lateNight, catering });
  const coverageCities = getCoverageCities();

  return (
    <>
      <section className="bg-neutral-950 text-white">
        <Section className="grid gap-8 py-14 lg:grid-cols-[1fr_360px] lg:items-end">
          <div className="max-w-3xl space-y-4">
            <Badge tone="amber" className="bg-amber-300 text-neutral-950">
              Best street tacos in SGV
            </Badge>
            <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
              Claimed taco spots across the San Gabriel Valley
            </h1>
            <p className="text-lg leading-8 text-neutral-200">
              Browse merchant-approved profiles, bilingual menus, late-night
              options, and catering-ready vendors. No copied Google listings.
            </p>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/10 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-200">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Current MVP coverage
            </div>
            <p className="mt-2 text-sm leading-6 text-neutral-200">
              Pasadena to Pomona, starting with claimed merchants and internal
              lead tools for outreach.
            </p>
          </div>
        </Section>
      </section>

      <Section className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <form className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 font-semibold text-neutral-950">
              <Filter className="h-4 w-4" aria-hidden="true" />
              Filters
            </div>
            <div className="mt-4 space-y-4">
              <div className="space-y-2">
                <label htmlFor="q" className="text-sm font-medium">
                  Search
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-neutral-500" />
                  <Input
                    id="q"
                    name="q"
                    defaultValue={query}
                    placeholder="birria, pastor, catering"
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="city" className="text-sm font-medium">
                  City
                </label>
                <select
                  id="city"
                  name="city"
                  defaultValue={city}
                  className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                >
                  <option value="">All SGV</option>
                  {cityBuckets.map((option) => (
                    <option key={option.slug} value={option.slug}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="tag" className="text-sm font-medium">
                  Tag
                </label>
                <select
                  id="tag"
                  name="tag"
                  defaultValue={tag}
                  className="h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm shadow-sm outline-none focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                >
                  <option value="">Any tag</option>
                  {cuisineTags.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-2 text-sm text-neutral-700">
                <input
                  type="checkbox"
                  name="lateNight"
                  value="true"
                  defaultChecked={lateNight}
                  className="h-4 w-4 rounded border-neutral-300"
                />
                Late-night
              </label>
              <label className="flex items-center gap-2 text-sm text-neutral-700">
                <input
                  type="checkbox"
                  name="catering"
                  value="true"
                  defaultChecked={catering}
                  className="h-4 w-4 rounded border-neutral-300"
                />
                Catering
              </label>
              <button className={cn(buttonVariants(), "w-full")} type="submit">
                Apply filters
              </button>
            </div>
          </form>

          <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-neutral-950">City pages</h2>
            <div className="mt-3 grid gap-2">
              {coverageCities.map((cityOption) => (
                <Link
                  key={cityOption.slug}
                  href={`/city/${cityOption.slug}`}
                  className="flex items-center justify-between rounded-md px-2 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                >
                  <span>{cityOption.name}</span>
                  <span className="text-xs text-neutral-500">
                    {cityOption.merchantCount}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-red-700">
                {results.length} claimed spot{results.length === 1 ? "" : "s"}
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-normal text-neutral-950">
                Merchant-approved directory
              </h2>
            </div>
          </div>
          {results.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {results.map((merchant) => (
                <MerchantCard key={merchant.id} merchant={merchant} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center">
              <h3 className="text-lg font-semibold text-neutral-950">
                No claimed vendors match these filters yet.
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                The admin lead finder can prospect this city without storing
                copied Google business details.
              </p>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}

function getString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}
