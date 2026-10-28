import LegalDocument from "@/components/legal/LegalDocument";
import { legalMetadata } from "@/lib/legal/metadata";
import { termsPassengers } from "@/lib/legal/terms-passengers";

export const metadata = legalMetadata(termsPassengers);

export default function Page() {
  return <LegalDocument doc={termsPassengers} />;
}
