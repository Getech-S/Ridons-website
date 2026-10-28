import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Legal.module.css";

/**
 * Renders the inline markup used in lib/legal:
 *   **bold**, {{Label|/href}} links and [placeholders] (brackets may nest).
 * Placeholders are highlighted while the documents are drafts.
 */
export default function RichText({ text, highlightPlaceholders }: { text: string; highlightPlaceholders: boolean }) {
  return <>{parse(text, highlightPlaceholders)}</>;
}

function parse(text: string, highlight: boolean): ReactNode[] {
  const out: ReactNode[] = [];
  let buf = "";
  let i = 0;
  const flush = () => {
    if (buf) out.push(buf);
    buf = "";
  };

  while (i < text.length) {
    if (text.startsWith("**", i)) {
      const end = text.indexOf("**", i + 2);
      if (end !== -1) {
        flush();
        out.push(<strong key={out.length}>{parse(text.slice(i + 2, end), highlight)}</strong>);
        i = end + 2;
        continue;
      }
    }

    if (text.startsWith("{{", i)) {
      const end = text.indexOf("}}", i + 2);
      if (end !== -1) {
        flush();
        const [label, href] = text.slice(i + 2, end).split("|");
        out.push(
          href.startsWith("/") ? (
            <Link key={out.length} href={href} className={styles.link}>
              {label}
            </Link>
          ) : (
            <a key={out.length} href={href} className={styles.link}>
              {label}
            </a>
          ),
        );
        i = end + 2;
        continue;
      }
    }

    if (text[i] === "[") {
      // Find the matching closing bracket, allowing nested [ ].
      let depth = 0;
      let j = i;
      for (; j < text.length; j++) {
        if (text[j] === "[") depth++;
        else if (text[j] === "]" && --depth === 0) break;
      }
      if (j < text.length) {
        flush();
        const inner = text.slice(i, j + 1);
        out.push(
          highlight ? (
            <mark key={out.length} className={styles.placeholder} title="To be completed before publication">
              {inner}
            </mark>
          ) : (
            inner
          ),
        );
        i = j + 1;
        continue;
      }
    }

    buf += text[i];
    i++;
  }
  flush();
  return out;
}

/** Plain text (no markup) for headings, tables of contents and metadata. */
export function plainText(text: string) {
  return text.replace(/\*\*/g, "").replace(/\{\{([^|}]+)\|[^}]+\}\}/g, "$1");
}
