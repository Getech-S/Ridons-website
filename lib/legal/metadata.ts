import type { Metadata } from "next";
import { LEGAL_STATUS } from "./index";
import type { LegalDoc } from "./types";

/** Search and sharing metadata for a legal document page. */
export function legalMetadata(doc: LegalDoc): Metadata {
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/legal/${doc.slug}` },
    openGraph: { title: doc.title, description: doc.description, url: `/legal/${doc.slug}` },
    // Drafts stay out of search results until the texts are final.
    robots: LEGAL_STATUS === "draft" ? { index: false, follow: true } : undefined,
  };
}
