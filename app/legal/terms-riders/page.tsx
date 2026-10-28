import LegalDocument from "@/components/legal/LegalDocument";
import { legalMetadata } from "@/lib/legal/metadata";
import { termsRiders } from "@/lib/legal/terms-riders";

export const metadata = legalMetadata(termsRiders);

export default function Page() {
  return <LegalDocument doc={termsRiders} />;
}
