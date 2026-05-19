import "server-only";

import { createClient } from "@supabase/supabase-js";
import { hasSupabaseAdminConfig, publicEnv, serverEnv } from "@/lib/env";
import type { Database } from "@/lib/database.types";

export function createSupabaseAdminClient() {
  if (!hasSupabaseAdminConfig) {
    throw new Error("Supabase service role env vars are missing.");
  }

  return createClient<Database>(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL!,
    serverEnv.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );
}
