import LegalDocument from "@/components/legal/LegalDocument";
import { legalMetadata } from "@/lib/legal/metadata";
import { privacy } from "@/lib/legal/privacy";

export const metadata = legalMetadata(privacy);

export default function Page() {
  return <LegalDocument doc={privacy} />;
}
