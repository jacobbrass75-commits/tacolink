"use client";

import { createBrowserClient } from "@supabase/ssr";
import { hasSupabaseBrowserConfig, publicEnv } from "@/lib/env";

export function createClient() {
  if (!hasSupabaseBrowserConfig) {
    throw new Error("Supabase browser env vars are missing.");
  }

  return createBrowserClient(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL!,
    publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
