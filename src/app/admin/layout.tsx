import Link from "next/link";
import { KanbanSquare, LayoutDashboard, Store, Telescope } from "lucide-react";
import { signOutAction } from "@/app/login/actions";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAppSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Lead map", icon: Telescope },
  { href: "/admin/merchants", label: "Merchants", icon: Store },
  { href: "/sgv", label: "Public guide", icon: KanbanSquare },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAppSession();

  return (
    <Section className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="h-fit rounded-lg border border-neutral-200 bg-white p-3 shadow-sm">
        <div className="mb-3 border-b border-neutral-100 px-3 pb-3">
          <Badge tone={session.mode === "demo" ? "amber" : "green"}>
            {session.mode === "demo" ? "Demo session" : "Signed in"}
          </Badge>
          <p className="mt-2 truncate text-xs text-neutral-600">
            {session.user.email}
          </p>
        </div>
        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Admin CRM
        </p>
        <nav className="grid gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={signOutAction} className="mt-3 px-3">
          <button
            type="submit"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-full")}
          >
            Sign out
          </button>
        </form>
      </aside>
      <div>{children}</div>
    </Section>
  );
}
