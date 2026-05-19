import type { Metadata } from "next";
import Link from "next/link";
import { LogIn, ShieldCheck, UserPlus } from "lucide-react";
import { signInAction, signUpAction } from "@/app/login/actions";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { hasSupabaseBrowserConfig } from "@/lib/env";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to TacoTech LA vendor and admin workspaces.",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const error = getString(params.error);
  const signedOut = getString(params.signed_out);
  const authMode = hasSupabaseBrowserConfig ? "Supabase Auth" : "Demo mode";

  return (
    <Section className="grid min-h-[calc(100svh-4rem)] content-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div className="space-y-5">
        <Badge tone={hasSupabaseBrowserConfig ? "green" : "amber"}>
          {authMode}
        </Badge>
        <h1 className="text-4xl font-semibold tracking-normal text-neutral-950 sm:text-5xl">
          Sign in to TacoTech LA
        </h1>
        <p className="max-w-xl text-lg leading-8 text-neutral-700">
          Access vendor menus, QR kits, catering leads, and admin sales tools.
          Without Supabase credentials, the app stays fully demoable with a
          synthetic local session.
        </p>
        <div className="grid gap-3 text-sm text-neutral-700">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            Public pages remain merchant-approved data only.
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            Admin Google details are live lookup only.
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account access</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-800">
              {error}
            </div>
          ) : null}
          {signedOut ? (
            <div className="mb-4 rounded-md bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900">
              Signed out.
            </div>
          ) : null}
          <form className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="owner@taqueria.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <button formAction={signInAction} className={cn(buttonVariants())}>
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Sign in
              </button>
              <button
                formAction={signUpAction}
                className={cn(buttonVariants({ variant: "secondary" }))}
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Create account
              </button>
            </div>
          </form>
          {!hasSupabaseBrowserConfig ? (
            <div className="mt-5 rounded-md bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              Supabase env vars are missing, so auth actions route into demo
              mode. Use{" "}
              <Link href="/vendor" className="font-semibold underline">
                vendor
              </Link>{" "}
              or{" "}
              <Link href="/admin" className="font-semibold underline">
                admin
              </Link>{" "}
              directly.
            </div>
          ) : null}
        </CardContent>
      </Card>
    </Section>
  );
}

function getString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}
