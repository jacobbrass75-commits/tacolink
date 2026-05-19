import "server-only";

import { redirect } from "next/navigation";
import { hasSupabaseBrowserConfig } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type AppSession = {
  mode: "supabase" | "demo";
  user: {
    id: string;
    email: string;
    role: "admin" | "merchant";
  };
};

export async function getAppSession(): Promise<AppSession> {
  if (!hasSupabaseBrowserConfig) {
    return demoSession();
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return demoSession();
  }

  const { data: appUser } = await supabase
    .from("users")
    .select("id,email,role")
    .eq("email", user.email)
    .maybeSingle();

  return {
    mode: "supabase",
    user: {
      id: appUser?.id ?? user.id,
      email: user.email,
      role: appUser?.role ?? "merchant",
    },
  };
}

export async function requireAppSession() {
  const session = await getAppSession();

  if (hasSupabaseBrowserConfig && session.mode === "demo") {
    redirect("/login");
  }

  return session;
}

export function demoSession(): AppSession {
  return {
    mode: "demo",
    user: {
      id: "demo_user",
      email: "demo@tacotech.local",
      role: "admin",
    },
  };
}
