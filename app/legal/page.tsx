import type { Metadata } from "next";
import Link from "next/link";
import RichText from "@/components/legal/RichText";
import styles from "@/components/legal/Legal.module.css";
import { LEGAL_DOCS, LEGAL_STATUS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Legal",
  description: "The Ridons Privacy Policy and Terms of Use for passengers and moto-taxi riders.",
  alternates: { canonical: "/legal" },
  robots: LEGAL_STATUS === "draft" ? { index: false, follow: true } : undefined,
};

const ICONS: Record<string, React.ReactNode> = {
  privacy: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Zm-3 9 2 2 4-4" />,
  "terms-passengers": <path d="M9 4h6m-7 2h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm1 6h6m-6 4h4" />,
  "terms-riders": (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <circle cx="9" cy="11" r="2.2" />
      <path d="M5.8 16.2c.6-1.5 1.8-2.3 3.2-2.3s2.6.8 3.2 2.3M14.5 10h3.5M14.5 13.5h2.5" />
    </>
  ),
};

export default function LegalHub() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Legal</li>
          </ol>
        </nav>
        <h1 className={styles.title}>Legal</h1>
        <p className={styles.hubIntro}>
          How Ridons works, what we promise passengers and riders, and how we look after your personal data.
        </p>
      </header>

      <div className={styles.cards}>
        {LEGAL_DOCS.map((doc) => (
          <Link key={doc.slug} href={`/legal/${doc.slug}`} className={styles.card}>
            <span className={styles.cardIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[doc.slug]}
              </svg>
            </span>
            <h2 className={styles.cardTitle}>{doc.shortTitle}</h2>
            <p className={styles.cardText}>{doc.description}</p>
            <p className={styles.cardText}>
              Last updated: <RichText text={doc.lastUpdated} highlightPlaceholders={LEGAL_STATUS === "draft"} />
            </p>
            <span className={styles.cardLink}>
              Read
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
