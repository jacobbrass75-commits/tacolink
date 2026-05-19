import { NextResponse } from "next/server";
import { hasSupabaseBrowserConfig, publicEnv } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") ?? "/vendor";

  if (code && hasSupabaseBrowserConfig) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL(next, publicEnv.NEXT_PUBLIC_SITE_URL));
}
