import Link from "next/link";
import { LogIn, MapPin, Store, UserRoundCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/sgv", label: "SGV Guide" },
  { href: "/claim", label: "Claim" },
  { href: "/vendor", label: "Vendor" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/92 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-red-700 text-white">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-base tracking-normal text-neutral-950">
            TacoTech LA
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden sm:inline-flex",
            )}
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Login
          </Link>
          <Link
            href="/sgv"
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
          >
            <Store className="h-4 w-4" aria-hidden="true" />
            Find tacos
          </Link>
          <Link
            href="/claim"
            className={cn(buttonVariants({ variant: "default", size: "sm" }))}
          >
            <UserRoundCheck className="h-4 w-4" aria-hidden="true" />
            Get listed
          </Link>
        </div>
      </div>
    </header>
  );
}
