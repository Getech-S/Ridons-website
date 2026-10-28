import { privacy } from "./privacy";
import { termsPassengers } from "./terms-passengers";
import { termsRiders } from "./terms-riders";
import type { LegalDoc } from "./types";

/**
 * "draft": shows an "under legal review" notice, highlights [bracketed] text that still has
 *          to be completed, and keeps the legal pages out of search engines.
 * "final": set this once every [bracket] is filled in and a lawyer has approved the texts.
 */
export const LEGAL_STATUS: "draft" | "final" = "draft";

export const LEGAL_DOCS: LegalDoc[] = [privacy, termsPassengers, termsRiders];

export type { Block, LegalDoc, Section } from "./types";
