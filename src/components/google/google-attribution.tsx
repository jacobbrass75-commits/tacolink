import Link from "next/link";

export function GoogleAttribution({ compact = false }: { compact?: boolean }) {
  return (
    <p className={compact ? "text-xs text-neutral-500" : "text-sm text-neutral-600"}>
      Place information shown in this admin view is fetched live from Google
      Places where configured and is not stored on unclaimed lead records.{" "}
      <Link
        href="https://www.google.com/maps"
        className="font-medium text-neutral-800 underline underline-offset-4"
      >
        Google
      </Link>
    </p>
  );
}
