import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { hasStripeConfig, hasSupabaseAdminConfig, serverEnv } from "@/lib/env";
import { getPlanForPriceId, type PlanId } from "@/lib/plans";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!hasStripeConfig || !serverEnv.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ received: true, mode: "demo" });
  }

  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      serverEnv.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid signature" },
      { status: 400 },
    );
  }

  if (hasSupabaseAdminConfig) {
    if (event.type === "checkout.session.completed") {
      await syncCheckoutSession(event.data.object);
    }

    if (
      event.type === "customer.subscription.created" ||
      event.type === "customer.subscription.updated" ||
      event.type === "customer.subscription.deleted"
    ) {
      await syncSubscription(event.data.object);
    }
  }

  return NextResponse.json({ received: true });
}

async function syncCheckoutSession(session: Stripe.Checkout.Session) {
  if (!session.subscription) return;

  const stripe = getStripe();
  const subscription = await stripe.subscriptions.retrieve(
    String(session.subscription),
  );
  await syncSubscription(subscription);
}

async function syncSubscription(subscription: Stripe.Subscription) {
  const supabase = createSupabaseAdminClient();
  const merchantSlug = subscription.metadata.merchant_slug;
  const metadataPlan = subscription.metadata.plan as PlanId | undefined;
  const priceId = subscription.items.data[0]?.price.id;
  const plan = metadataPlan ?? getPlanForPriceId(priceId) ?? "starter";

  if (!merchantSlug) return;

  const { data: merchant } = await supabase
    .from("merchants")
    .select("id")
    .eq("slug", merchantSlug)
    .maybeSingle();

  if (!merchant) return;

  await supabase.from("subscriptions").upsert(
    {
      merchant_id: merchant.id,
      stripe_customer_id:
        typeof subscription.customer === "string"
          ? subscription.customer
          : subscription.customer.id,
      stripe_subscription_id: subscription.id,
      plan,
      status: mapStripeStatus(subscription.status),
    },
    { onConflict: "stripe_subscription_id" },
  );

  await supabase
    .from("merchants")
    .update({ plan })
    .eq("id", merchant.id);
}

function mapStripeStatus(status: Stripe.Subscription.Status) {
  if (status === "active") return "active";
  if (status === "trialing") return "trialing";
  if (status === "past_due") return "past_due";
  if (status === "canceled") return "canceled";
  return "incomplete";
}
