import "server-only";

import Stripe from "stripe";
import { hasStripeConfig, serverEnv } from "@/lib/env";

let stripe: Stripe | null = null;

export function getStripe() {
  if (!hasStripeConfig) {
    throw new Error("STRIPE_SECRET_KEY is missing.");
  }

  stripe ??= new Stripe(serverEnv.STRIPE_SECRET_KEY!);
  return stripe;
}
