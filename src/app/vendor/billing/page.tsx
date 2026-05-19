import type { Metadata } from "next";
import { CheckCircle2, CreditCard, ExternalLink } from "lucide-react";
import {
  createBillingPortalAction,
  createCheckoutSessionAction,
} from "@/app/vendor/billing/actions";
import { PlanBadge, PlanGate } from "@/components/vendor/plan-gate";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { merchants } from "@/lib/merchants";
import { featureLabels, plans, type PlanId } from "@/lib/plans";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Vendor Billing",
  description: "Manage TacoTech LA subscriptions and plan-gated vendor tools.",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const merchant = merchants[0];
const currentPlan = merchant.plan as PlanId;

export default async function VendorBillingPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="green">Subscription-ready SaaS</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            Billing and plan access
          </h1>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-neutral-600">
            Stripe checkout and portal actions are live when Stripe env vars are
            present. Without keys, this page stays demoable and explains what
            would happen.
          </p>
        </div>
        <PlanBadge planId={currentPlan} />
      </div>

      <StatusBanner params={params} />

      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              "border-neutral-300",
              plan.id === currentPlan && "border-emerald-500 ring-2 ring-emerald-100",
            )}
          >
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{plan.name}</CardTitle>
                {plan.id === currentPlan ? <Badge tone="green">Current</Badge> : null}
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-normal text-neutral-950">
                  ${plan.monthlyPrice}
                  <span className="text-sm font-medium text-neutral-500">/mo</span>
                </p>
                <p className="mt-1 text-xs font-medium text-neutral-500">
                  {plan.setupCopy}
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 text-sm text-neutral-700">
                {plan.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700" aria-hidden="true" />
                    {bullet}
                  </div>
                ))}
              </div>
              <form action={createCheckoutSessionAction} className="mt-5">
                <input type="hidden" name="merchant_slug" value={merchant.slug} />
                <input type="hidden" name="plan" value={plan.id} />
                <button
                  type="submit"
                  className={cn(
                    buttonVariants({
                      variant: plan.id === currentPlan ? "secondary" : "default",
                    }),
                    "w-full",
                  )}
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  {plan.id === currentPlan ? "Renew checkout" : "Start checkout"}
                </button>
              </form>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <PlanGate planId={currentPlan} feature="gbp_management">
          <Card>
            <CardHeader>
              <CardTitle>Google Business Profile management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-neutral-700">
                Pro plan includes authorized GBP review monitoring, response
                drafts, weekly posts, and quarterly reporting.
              </p>
            </CardContent>
          </Card>
        </PlanGate>

        <Card>
          <CardHeader>
            <CardTitle>Billing portal</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-neutral-600">
              Use Stripe&apos;s hosted portal for card updates, invoices, and
              cancellation workflows.
            </p>
            <form action={createBillingPortalAction} className="mt-4">
              <input type="hidden" name="merchant_slug" value={merchant.slug} />
              <button
                type="submit"
                className={cn(buttonVariants({ variant: "secondary" }), "w-full")}
              >
                Open portal
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Plan feature matrix</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-4">
            {Object.entries(featureLabels).map(([feature, label]) => (
              <div key={feature} className="rounded-md border border-neutral-200 p-3">
                <p className="text-sm font-semibold text-neutral-950">{label}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {plans
                    .filter((plan) =>
                      plan.features.includes(feature as keyof typeof featureLabels),
                    )
                    .map((plan) => (
                      <Badge key={plan.id}>{plan.name}</Badge>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatusBanner({
  params,
}: {
  params: Record<string, string | string[] | undefined>;
}) {
  const demo = getString(params.demo);
  const checkout = getString(params.checkout);
  const error = getString(params.error);

  if (error) {
    return (
      <div className="rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
        {error}
      </div>
    );
  }

  if (checkout === "success") {
    return (
      <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
        Checkout completed. Stripe webhook will sync the subscription when configured.
      </div>
    );
  }

  if (demo) {
    return (
      <div className="rounded-md bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950">
        Demo billing action: configure Stripe secret, price IDs, webhook secret,
        and Supabase service credentials to run this live.
      </div>
    );
  }

  return null;
}

function getString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}
