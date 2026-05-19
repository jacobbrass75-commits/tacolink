import Link from "next/link";
import { MapPin, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type ProspectMapPin = {
  id: string;
  href: string;
  label: string;
  city: string;
  status: string;
  demoStatus: string;
  source: string;
  latitude: number;
  longitude: number;
};

const bounds = {
  minLat: 33.74,
  maxLat: 34.18,
  minLng: -118.36,
  maxLng: -117.72,
};

export function ProspectMap({ pins }: { pins: ProspectMapPin[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-950 shadow-sm">
      <div className="relative min-h-[420px] md:min-h-[560px]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(239,68,68,0.28),transparent_34%),linear-gradient(315deg,rgba(20,184,166,0.20),transparent_38%),linear-gradient(180deg,rgba(245,158,11,0.18),transparent_55%)]" />
        <div className="absolute left-[8%] right-[8%] top-[23%] h-1 rotate-[-8deg] rounded-full bg-amber-300/35" />
        <div className="absolute bottom-[28%] left-[5%] right-[10%] h-1 rotate-[7deg] rounded-full bg-cyan-200/30" />
        <div className="absolute bottom-[14%] left-[13%] right-[4%] h-1 rotate-[-3deg] rounded-full bg-red-300/30" />
        <div className="absolute left-5 top-5 rounded-md bg-white/95 px-3 py-2 text-xs font-semibold text-neutral-950 shadow-sm">
          Los Angeles taco prospect map
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          <Badge tone="red">Stand</Badge>
          <Badge tone="blue">Truck</Badge>
          <Badge tone="green">Demo ready</Badge>
          <Badge tone="amber">Manual</Badge>
        </div>

        {pins.map((pin) => {
          const position = getPinPosition(pin.latitude, pin.longitude);
          const isTruck = pin.label.toLowerCase().includes("truck") || pin.source === "manual";
          const isDemoReady =
            pin.demoStatus === "generated" ||
            pin.demoStatus === "reviewed" ||
            pin.demoStatus === "ready_to_show";

          return (
            <Link
              key={pin.id}
              href={pin.href}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${position.left}%`, top: `${position.top}%` }}
              aria-label={`Open ${pin.label}`}
            >
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-white shadow-lg transition-transform group-hover:scale-110",
                  isDemoReady
                    ? "bg-emerald-700"
                    : pin.source === "manual"
                      ? "bg-amber-700"
                      : "bg-red-700",
                )}
              >
                {isTruck ? (
                  <Truck className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <span className="pointer-events-none absolute left-1/2 top-11 hidden w-52 -translate-x-1/2 rounded-md bg-white p-3 text-left text-xs text-neutral-700 shadow-xl ring-1 ring-neutral-200 group-hover:block">
                <span className="block font-semibold text-neutral-950">{pin.label}</span>
                <span className="mt-1 block">{pin.city}</span>
                <span className="mt-1 block capitalize">
                  {pin.status.replaceAll("_", " ")} · {pin.demoStatus.replaceAll("_", " ")}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function getPinPosition(latitude: number, longitude: number) {
  const left =
    ((clamp(longitude, bounds.minLng, bounds.maxLng) - bounds.minLng) /
      (bounds.maxLng - bounds.minLng)) *
    100;
  const top =
    ((bounds.maxLat - clamp(latitude, bounds.minLat, bounds.maxLat)) /
      (bounds.maxLat - bounds.minLat)) *
    100;

  return {
    left: clamp(left, 4, 96),
    top: clamp(top, 8, 92),
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
