/**
 * Legal documents are stored as plain data and rendered by components/legal.
 *
 * Inline text supports:
 *   **bold**            → bold text
 *   [placeholder]       → highlighted "still to complete" text (brackets may nest)
 *   {{Label|/href}}     → link
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type Section = {
  /** Anchor id, e.g. "your-rights" → /legal/privacy#your-rights */
  id: string;
  title: string;
  blocks: Block[];
};

export type LegalDoc = {
  slug: "privacy" | "terms-passengers" | "terms-riders" | "delete-account";
  /** Short name used in tabs, footer and the hub. */
  shortTitle: string;
  title: string;
  subtitle: string;
  /** One-line description for the hub page and search engines. */
  description: string;
  effectiveDate: string;
  lastUpdated: string;
  summaryTitle: string;
  summary: string[];
  sections: Section[];
};
