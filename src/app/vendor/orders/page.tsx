import { CalendarDays, Phone, ShoppingBag, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const orders = [
  {
    id: "ord_001",
    type: "order",
    customer: "Ana M.",
    phone: "(626) 555-0141",
    detail: "6 pastor tacos, 4 asada tacos, salsa verde",
    status: "new",
  },
  {
    id: "cat_001",
    type: "catering",
    customer: "Miguel R.",
    phone: "(626) 555-0188",
    detail: "Corporate lunch, 75 guests, taco bar, June 7",
    status: "needs callback",
  },
  {
    id: "cat_002",
    type: "catering",
    customer: "St. Gabriel School",
    phone: "(626) 555-0104",
    detail: "School fundraiser, 120 guests, tray pickup",
    status: "quoted",
  },
];

export default function VendorOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge tone="amber">Orders and catering</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
          Incoming leads
        </h1>
        <p className="mt-1 text-sm leading-6 text-neutral-600">
          A simple queue for phone orders, QR menu requests, and catering forms.
        </p>
      </div>
      <div className="grid gap-4">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {order.type === "order" ? (
                    <ShoppingBag className="h-5 w-5 text-red-700" aria-hidden="true" />
                  ) : (
                    <CalendarDays className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  )}
                  <CardTitle>{order.customer}</CardTitle>
                </div>
                <Badge tone={order.status === "new" ? "red" : "green"}>
                  {order.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <p className="text-sm leading-6 text-neutral-700">{order.detail}</p>
                <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {order.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <UsersRound className="h-4 w-4" aria-hidden="true" />
                    Reply by SMS
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
