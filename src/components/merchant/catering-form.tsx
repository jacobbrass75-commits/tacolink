import { CalendarDays, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Merchant } from "@/lib/merchants";

export function CateringForm({ merchant }: { merchant: Merchant }) {
  return (
    <form className="grid gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
      <div>
        <h3 className="text-lg font-semibold tracking-normal text-neutral-950">
          Catering / Eventos
        </h3>
        <p className="mt-1 text-sm leading-6 text-neutral-600">
          Request a taco bar, tray pickup, or private event from{" "}
          {merchant.businessName}.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="customer_name">Name / Nombre</Label>
          <Input id="customer_name" name="customer_name" placeholder="Your name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="customer_phone">Phone / Telefono</Label>
          <Input id="customer_phone" name="customer_phone" placeholder="(626) 555-0000" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="event_date">Date / Fecha</Label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-neutral-500" />
            <Input id="event_date" name="event_date" type="date" className="pl-10" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="guest_count">Guests / Invitados</Label>
          <div className="relative">
            <UsersRound className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-neutral-500" />
            <Input
              id="guest_count"
              name="guest_count"
              type="number"
              min="1"
              placeholder="50"
              className="pl-10"
            />
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Notes / Notas</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Location, taco bar or pickup, budget, and preferred callback time."
        />
      </div>
      <Button type="button">Send request</Button>
    </form>
  );
}
