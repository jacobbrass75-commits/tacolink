import Link from "next/link";
import {
  BarChart3,
  BadgeDollarSign,
  ClipboardList,
  Eye,
  Images,
  QrCode,
  Settings2,
} from "lucide-react";
import { Section } from "@/components/layout/section";
import { signOutAction } from "@/app/login/actions";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAppSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/vendor", label: "Dashboard", icon: BarChart3 },
  { href: "/vendor/profile", label: "Profile", icon: Settings2 },
  { href: "/vendor/menu", label: "Menu", icon: QrCode },
  { href: "/vendor/photos", label: "Photos", icon: Images },
  { href: "/vendor/preview", label: "Preview", icon: Eye },
  { href: "/vendor/orders", label: "Orders", icon: ClipboardList },
  { href: "/vendor/billing", label: "Billing", icon: BadgeDollarSign },
];

export default async function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
          Vendor tools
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
