import Link from "next/link";
import Image from "next/image";
import { Clock3, MapPin, PartyPopper } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Merchant } from "@/lib/merchants";
import { cn } from "@/lib/utils";

export function MerchantCard({ merchant }: { merchant: Merchant }) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        <Image
          src={merchant.heroImageUrl}
          alt={`${merchant.businessName} tacos`}
          width={720}
          height={540}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {merchant.isLateNight ? (
              <Badge tone="blue">
                <Clock3 className="mr-1 h-3 w-3" aria-hidden="true" />
                Late-night
              </Badge>
            ) : null}
            {merchant.hasCatering ? (
              <Badge tone="green">
                <PartyPopper className="mr-1 h-3 w-3" aria-hidden="true" />
                Catering
              </Badge>
            ) : null}
          </div>
          <h3 className="text-xl font-semibold tracking-normal text-neutral-950">
            {merchant.businessName}
          </h3>
          <p className="flex items-center gap-2 text-sm text-neutral-600">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {merchant.city}
          </p>
          <p className="line-clamp-3 text-sm leading-6 text-neutral-700">
            {merchant.publicDescription}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {merchant.tags.slice(0, 4).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <Link
          href={`/spot/${merchant.slug}`}
          className={cn(buttonVariants({ variant: "default" }), "w-full")}
        >
          View spot
        </Link>
      </div>
    </Card>
  );
}
