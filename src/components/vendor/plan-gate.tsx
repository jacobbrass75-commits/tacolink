import { LockKeyhole, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  canUseFeature,
  featureLabels,
  getPlan,
  type PlanFeatureId,
  type PlanId,
} from "@/lib/plans";

export function PlanGate({
  planId,
  feature,
  children,
}: {
  planId: PlanId;
  feature: PlanFeatureId;
  children: React.ReactNode;
}) {
  const allowed = canUseFeature(planId, feature);

  if (allowed) return <>{children}</>;

  return (
    <Card className="border-amber-200 bg-amber-50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <LockKeyhole className="h-5 w-5 text-amber-800" aria-hidden="true" />
          <CardTitle>{featureLabels[feature]} is gated</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-amber-950">
          The current {getPlan(planId).name} plan does not include this tool.
          Upgrade to unlock it for the vendor.
        </p>
      </CardContent>
    </Card>
  );
}

export function PlanBadge({ planId }: { planId: PlanId }) {
  const plan = getPlan(planId);

  return (
    <Badge tone={planId === "pro" ? "green" : planId === "growth" ? "blue" : "amber"}>
      <Sparkles className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
      {plan.name} plan
    </Badge>
  );
}
