"use client";

import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Link2,
  MessageSquareText,
  Save,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveVendorProfileAction } from "@/app/vendor/actions";
import type { Merchant } from "@/lib/merchants";

type ProfileDraft = {
  businessName: string;
  publicDescription: string;
  publicDescriptionEs: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  serviceArea: string;
  instagramUrl: string;
  tiktokUrl: string;
  orderingLink: string;
  paymentLink: string;
  cateringAvailable: boolean;
  cateringModes: string[];
  smsKeyword: string;
  weeklySpecial: string;
};

const cateringModeOptions = ["Taco bar", "Tray pickup", "Corporate lunch"];

export function ProfileEditor({ merchant }: { merchant: Merchant }) {
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [draft, setDraft] = useState<ProfileDraft>({
    businessName: merchant.businessName,
    publicDescription: merchant.publicDescription,
    publicDescriptionEs: merchant.publicDescriptionEs,
    phone: merchant.phone,
    email: merchant.email,
    addressLine: merchant.addressLine,
    city: merchant.city,
    serviceArea: merchant.serviceArea,
    instagramUrl: merchant.instagramUrl ?? "",
    tiktokUrl: merchant.tiktokUrl ?? "",
    orderingLink: merchant.orderUrl,
    paymentLink: "",
    cateringAvailable: merchant.hasCatering,
    cateringModes: merchant.hasCatering ? ["Taco bar", "Tray pickup"] : [],
    smsKeyword: "TACOS",
    weeklySpecial: "3 tacos + agua fresca special",
  });

  const completion = useMemo(() => {
    const checks = [
      draft.businessName,
      draft.publicDescription,
      draft.phone,
      draft.city,
      draft.orderingLink,
      draft.cateringAvailable ? draft.cateringModes.length.toString() : "done",
      draft.smsKeyword,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [draft]);

  function patch(next: Partial<ProfileDraft>) {
    setDraft((current) => ({ ...current, ...next }));
  }

  function toggleMode(mode: string) {
    setDraft((current) => ({
      ...current,
      cateringModes: current.cateringModes.includes(mode)
        ? current.cateringModes.filter((item) => item !== mode)
        : [...current.cateringModes, mode],
    }));
  }

  return (
    <form
      action={saveVendorProfileAction}
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]"
    >
      <input type="hidden" name="merchant_slug" value={merchant.slug} />
      <div className="space-y-5">
        <div>
          <Badge tone="green">Merchant workspace</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
            Business profile
          </h1>
          <p className="mt-1 text-sm leading-6 text-neutral-600">
            Manage the merchant-approved details that power the public microsite.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Public business details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="business-name">Business name</Label>
                <Input
                  id="business-name"
                  name="business_name"
                  value={draft.businessName}
                  onChange={(event) => patch({ businessName: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  name="city"
                  value={draft.city}
                  onChange={(event) => patch({ city: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={draft.phone}
                  onChange={(event) => patch({ phone: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={draft.email}
                  onChange={(event) => patch({ email: event.target.value })}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Address or service area note</Label>
                <Input
                  id="address"
                  name="address_line"
                  value={draft.addressLine}
                  onChange={(event) => patch({ addressLine: event.target.value })}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="service-area">Service area</Label>
                <Input
                  id="service-area"
                  name="service_area"
                  value={draft.serviceArea}
                  onChange={(event) => patch({ serviceArea: event.target.value })}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description-en">Public description</Label>
                <Textarea
                  id="description-en"
                  name="public_description"
                  value={draft.publicDescription}
                  onChange={(event) =>
                    patch({ publicDescription: event.target.value })
                  }
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description-es">Descripcion publica</Label>
                <Textarea
                  id="description-es"
                  name="public_description_es"
                  value={draft.publicDescriptionEs}
                  onChange={(event) =>
                    patch({ publicDescriptionEs: event.target.value })
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ordering, catering, and promos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ordering-link">Ordering link</Label>
                <Input
                  id="ordering-link"
                  name="ordering_link"
                  value={draft.orderingLink}
                  onChange={(event) => patch({ orderingLink: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="payment-link">Payment link</Label>
                <Input
                  id="payment-link"
                  name="payment_link"
                  value={draft.paymentLink}
                  placeholder="Stripe or Square link"
                  onChange={(event) => patch({ paymentLink: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input
                  id="instagram"
                  name="instagram_url"
                  value={draft.instagramUrl}
                  onChange={(event) => patch({ instagramUrl: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tiktok">TikTok</Label>
                <Input
                  id="tiktok"
                  name="tiktok_url"
                  value={draft.tiktokUrl}
                  onChange={(event) => patch({ tiktokUrl: event.target.value })}
                />
              </div>
              <label className="flex items-center gap-3 rounded-md border border-neutral-200 p-3 text-sm font-medium text-neutral-800 sm:col-span-2">
                <input
                  type="checkbox"
                  name="catering_available"
                  checked={draft.cateringAvailable}
                  onChange={(event) =>
                    patch({ cateringAvailable: event.target.checked })
                  }
                  className="h-4 w-4 rounded border-neutral-300"
                />
                Accept catering requests / Aceptar eventos
              </label>
              {draft.cateringAvailable ? (
                <div className="grid gap-2 sm:col-span-2 sm:grid-cols-3">
                  {cateringModeOptions.map((mode) => (
                    <label
                      key={mode}
                      className="flex items-center gap-2 rounded-md border border-neutral-200 p-3 text-sm text-neutral-700"
                    >
                      <input
                        type="checkbox"
                        name="catering_modes"
                        value={mode}
                        checked={draft.cateringModes.includes(mode)}
                        onChange={() => toggleMode(mode)}
                        className="h-4 w-4 rounded border-neutral-300"
                      />
                      {mode}
                    </label>
                  ))}
                </div>
              ) : null}
              <div className="space-y-2">
                <Label htmlFor="sms-keyword">SMS keyword</Label>
                <Input
                  id="sms-keyword"
                  name="sms_keyword"
                  value={draft.smsKeyword}
                  onChange={(event) => patch({ smsKeyword: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weekly-special">Weekly special</Label>
                <Input
                  id="weekly-special"
                  name="weekly_special"
                  value={draft.weeklySpecial}
                  onChange={(event) => patch({ weeklySpecial: event.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="submit"
            onClick={() => setSavedAt(new Date().toLocaleTimeString())}
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save profile draft
          </Button>
          {savedAt ? (
            <span className="text-sm font-medium text-emerald-800">
              Draft saved at {savedAt}
            </span>
          ) : null}
        </div>
      </div>

      <aside className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Demo readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-semibold tracking-normal text-neutral-950">
              {completion}%
            </div>
            <div className="mt-3 h-2 rounded-full bg-neutral-100">
              <div
                className="h-2 rounded-full bg-emerald-700"
                style={{ width: `${completion}%` }}
              />
            </div>
            <div className="mt-4 grid gap-3 text-sm text-neutral-700">
              {[
                "Bilingual public copy",
                "Ordering link",
                "Catering settings",
                "SMS promo keyword",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer CTA preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 rounded-md bg-neutral-950 p-4 text-white">
              <p className="text-lg font-semibold">{draft.businessName}</p>
              <p className="text-sm leading-6 text-neutral-200">
                {draft.weeklySpecial}
              </p>
              <div className="grid gap-2">
                <a
                  href={draft.orderingLink}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-white px-3 text-sm font-semibold text-neutral-950"
                >
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                  Order now
                </a>
                {draft.cateringAvailable ? (
                  <span className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-emerald-600 px-3 text-sm font-semibold">
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    Catering
                  </span>
                ) : null}
                <span className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-amber-300 px-3 text-sm font-semibold text-neutral-950">
                  <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                  Text {draft.smsKeyword}
                </span>
              </div>
            </div>
            <a
              href={`/spot/${merchant.slug}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 underline underline-offset-4"
            >
              Open public microsite
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </CardContent>
        </Card>
      </aside>
    </form>
  );
}
