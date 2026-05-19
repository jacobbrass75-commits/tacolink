import { MicrositePreview } from "@/components/vendor/microsite-preview";
import { merchants } from "@/lib/merchants";

export default function VendorPreviewPage() {
  return <MicrositePreview merchant={merchants[0]} />;
}
