import { serverEnv } from "@/lib/env";

export type PlanId = "starter" | "growth" | "pro";

export type PlanFeatureId =
  | "website"
  | "qr_menu"
  | "ordering"
  | "catering"
  | "review_support"
  | "sms_promos"
  | "analytics"
  | "gbp_management";

export type Plan = {
  id: PlanId;
  name: string;
  monthlyPrice: number;
  setupCopy: string;
  priceId?: string;
  features: PlanFeatureId[];
  bullets: string[];
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 149,
    setupCopy: "$299 setup or launch promo",
    priceId: serverEnv.STRIPE_STARTER_PRICE_ID,
    features: ["website", "qr_menu", "analytics"],
    bullets: [
      "Mobile microsite",
      "Digital menu and QR menu",
      "Click-to-call and directions",
      "Monthly menu/site updates",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthlyPrice: 299,
    setupCopy: "$0 setup launch option",
    priceId: serverEnv.STRIPE_GROWTH_PRICE_ID,
    features: [
      "website",
      "qr_menu",
      "ordering",
      "catering",
      "review_support",
      "sms_promos",
      "analytics",
    ],
    bullets: [
      "Everything in Starter",
      "Online ordering or payment link",
      "Catering request form",
      "SMS customer list setup",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 499,
    setupCopy: "Custom onboarding",
    priceId: serverEnv.STRIPE_PRO_PRICE_ID,
    features: [
      "website",
      "qr_menu",
      "ordering",
      "catering",
      "review_support",
      "sms_promos",
      "analytics",
      "gbp_management",
    ],
    bullets: [
      "Everything in Growth",
      "Google Business Profile management",
      "Review monitoring and response drafts",
      "Quarterly business report",
    ],
  },
];

export const featureLabels: Record<PlanFeatureId, string> = {
  website: "Mobile website",
  qr_menu: "QR menu kit",
  ordering: "Ordering links",
  catering: "Catering engine",
  review_support: "Review response workflow",
  sms_promos: "SMS promos",
  analytics: "Analytics report",
  gbp_management: "Google Business Profile management",
};

export function getPlan(planId: PlanId) {
  return plans.find((plan) => plan.id === planId) ?? plans[0];
}

export function canUseFeature(planId: PlanId, feature: PlanFeatureId) {
  return getPlan(planId).features.includes(feature);
}

export function getPlanForPriceId(priceId?: string | null): PlanId | null {
  if (!priceId) return null;
  return plans.find((plan) => plan.priceId === priceId)?.id ?? null;
}
