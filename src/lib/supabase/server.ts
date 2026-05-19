import "server-only";

import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { hasSupabaseBrowserConfig, publicEnv } from "@/lib/env";
import type { Database } from "@/lib/database.types";

export async function createServerSupabaseClient(): Promise<
  SupabaseClient<Database>
> {
  if (!hasSupabaseBrowserConfig) {
    throw new Error("Supabase server env vars are missing.");
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL!,
    publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Server Components cannot always write cookies; route handlers can.
          }
        },
      },
    },
  );
}
