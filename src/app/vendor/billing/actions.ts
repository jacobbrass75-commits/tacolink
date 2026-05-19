"use server";

import { redirect } from "next/navigation";
import { hasStripeConfig, hasSupabaseAdminConfig, publicEnv, serverEnv } from "@/lib/env";
import { merchants } from "@/lib/merchants";
import { getPlan, type PlanId } from "@/lib/plans";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/server";

export async function createCheckoutSessionAction(formData: FormData) {
  const planId = String(formData.get("plan") ?? "starter") as PlanId;
  const merchantSlug = String(formData.get("merchant_slug") ?? "el-pastor-oro");
  const plan = getPlan(planId);

  if (!hasStripeConfig || !plan.priceId) {
    redirect(`/vendor/billing?demo=checkout&plan=${planId}`);
  }

  const merchant = await getMerchantForBilling(merchantSlug);
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: merchant.email ?? undefined,
    line_items: [{ price: plan.priceId, quantity: 1 }],
    success_url: `${publicEnv.NEXT_PUBLIC_SITE_URL}/vendor/billing?checkout=success&plan=${planId}`,
    cancel_url: `${publicEnv.NEXT_PUBLIC_SITE_URL}/vendor/billing?checkout=cancelled&plan=${planId}`,
    metadata: {
      merchant_slug: merchantSlug,
      merchant_id: merchant.id,
      plan: planId,
    },
    subscription_data: {
      metadata: {
        merchant_slug: merchantSlug,
        merchant_id: merchant.id,
        plan: planId,
      },
    },
  });

  if (!session.url) redirect("/vendor/billing?error=missing_checkout_url");
  redirect(session.url);
}

export async function createBillingPortalAction(formData: FormData) {
  const merchantSlug = String(formData.get("merchant_slug") ?? "el-pastor-oro");

  if (!hasStripeConfig || !hasSupabaseAdminConfig) {
    redirect("/vendor/billing?demo=portal");
  }

  const supabase = createSupabaseAdminClient();
  const { data: merchant, error: merchantError } = await supabase
    .from("merchants")
    .select("id")
    .eq("slug", merchantSlug)
    .single();

  if (merchantError) {
    redirect(`/vendor/billing?error=${encodeURIComponent(merchantError.message)}`);
  }

  const { data: subscription, error: subscriptionError } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("merchant_id", merchant.id)
    .not("stripe_customer_id", "is", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (subscriptionError) {
    redirect(
      `/vendor/billing?error=${encodeURIComponent(subscriptionError.message)}`,
    );
  }

  if (!subscription?.stripe_customer_id) {
    redirect("/vendor/billing?demo=portal_missing_customer");
  }

  const stripe = getStripe();
  const portal = await stripe.billingPortal.sessions.create({
    customer: subscription.stripe_customer_id,
    return_url:
      serverEnv.STRIPE_BILLING_PORTAL_RETURN_URL ??
      `${publicEnv.NEXT_PUBLIC_SITE_URL}/vendor/billing`,
  });

  redirect(portal.url);
}

async function getMerchantForBilling(slug: string) {
  if (!hasSupabaseAdminConfig) {
    const merchant = merchants.find((item) => item.slug === slug) ?? merchants[0];
    return {
      id: merchant.id,
      email: merchant.email,
    };
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("merchants")
    .select("id,email")
    .eq("slug", slug)
    .single();

  if (error) {
    redirect(`/vendor/billing?error=${encodeURIComponent(error.message)}`);
  }

  return data;
}
