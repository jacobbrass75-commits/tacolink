import type { Metadata } from "next";
import { CheckCircle2, Languages, Send } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "Claim Your Taco Business",
  description:
    "Claim a TacoTech LA vendor profile and request a bilingual website, QR menu, ordering link, and catering form.",
};

const packageBullets = [
  "Mobile website and claimed profile",
  "Bilingual digital menu",
  "QR code menu kit",
  "Catering request form",
  "Monthly menu updates and analytics",
];

export default function ClaimPage() {
  return (
    <Section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <Badge tone="red">Vendor onboarding</Badge>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-normal text-neutral-950 sm:text-5xl">
            Claim your taco business
          </h1>
          <p className="text-lg leading-8 text-neutral-700">
            Tell us what you want customers to see. After a vendor signs up,
            TacoTech LA stores merchant-approved business data, menu items,
            photos, and service details.
          </p>
        </div>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <CardTitle>Bilingual by default</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {packageBullets.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <form className="grid gap-5 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="business_name">Business name</Label>
            <Input id="business_name" name="business_name" placeholder="Your taco business" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="owner_name">Owner name</Label>
            <Input id="owner_name" name="owner_name" placeholder="Owner or manager" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" placeholder="(626) 555-0000" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="owner@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" name="city" placeholder="Alhambra" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="instagram">Instagram or TikTok</Label>
            <Input id="instagram" name="instagram" placeholder="@yourbusiness" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="needs">What do you need first?</Label>
          <Textarea
            id="needs"
            name="needs"
            placeholder="Website, QR menu, catering form, ordering link, Google profile help, SMS promos..."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="approved_copy">Merchant-approved description</Label>
          <Textarea
            id="approved_copy"
            name="approved_copy"
            placeholder="Describe your food, hours, service area, and catering options in your own words."
          />
        </div>
        <Button type="button" className="w-full">
          <Send className="h-4 w-4" aria-hidden="true" />
          Send claim request
        </Button>
      </form>
    </Section>
  );
}
