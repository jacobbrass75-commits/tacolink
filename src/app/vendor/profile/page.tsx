import { ProfileEditor } from "@/components/vendor/profile-editor";
import { merchants } from "@/lib/merchants";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function VendorProfilePage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <div className="space-y-4">
      <SaveBanner saved={params.saved} error={params.error} />
      <ProfileEditor merchant={merchants[0]} />
    </div>
  );
}

function SaveBanner({
  saved,
  error,
}: {
  saved?: string | string[];
  error?: string | string[];
}) {
  const savedValue = Array.isArray(saved) ? saved[0] : saved;
  const errorValue = Array.isArray(error) ? error[0] : error;

  if (errorValue) {
    return (
      <div className="rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
        {errorValue}
      </div>
    );
  }

  if (!savedValue) return null;

  return (
    <div className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
      {savedValue === "demo"
        ? "Demo save complete. Add Supabase service credentials to persist this profile."
        : "Profile saved to Supabase."}
    </div>
  );
}
