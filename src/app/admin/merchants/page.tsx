import Link from "next/link";
import { ExternalLink, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { merchants } from "@/lib/merchants";
import { cn } from "@/lib/utils";

export default function AdminMerchantsPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge tone="green">Claimed vendors</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
          Merchant management
        </h1>
        <p className="mt-1 text-sm leading-6 text-neutral-600">
          Profiles listed here use merchant-approved data and can power public
          pages, menus, QR codes, and catering forms.
        </p>
      </div>

      <div className="grid gap-4">
        {merchants.map((merchant) => (
          <Card key={merchant.id}>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-red-50 text-red-700">
                    <Store className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <CardTitle>{merchant.businessName}</CardTitle>
                    <p className="mt-1 text-sm text-neutral-600">
                      {merchant.city} - {merchant.menu.length} menu items
                    </p>
                  </div>
                </div>
                <Badge tone={merchant.hasCatering ? "green" : "neutral"}>
                  {merchant.hasCatering ? "Catering" : "No catering"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                <p className="text-sm leading-6 text-neutral-700">
                  {merchant.publicDescription}
                </p>
                <Link
                  href={`/spot/${merchant.slug}`}
                  className={cn(buttonVariants({ variant: "secondary" }))}
                >
                  Public page
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
