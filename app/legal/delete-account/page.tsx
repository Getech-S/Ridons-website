import LegalDocument from "@/components/legal/LegalDocument";
import { deleteAccount } from "@/lib/legal/delete-account";
import { legalMetadata } from "@/lib/legal/metadata";


export const metadata = legalMetadata(deleteAccount);

export default function Page() {
  return <LegalDocument doc={deleteAccount} />;
}
