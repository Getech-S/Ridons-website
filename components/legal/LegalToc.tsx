"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Legal.module.css";

type Item = { id: string; label: string };

/** Desktop: sticky list that highlights the section being read. Phones: collapsible "On this page". */
export default function LegalToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A section counts as "being read" once its heading passes the upper part of the screen.
      { rootMargin: "-110px 0px -65% 0px" },
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  // Keep the highlighted entry visible inside the scrollable sidebar.
  useEffect(() => {
    const link = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    link?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const links = (onPick?: (e: React.MouseEvent<HTMLAnchorElement>) => void) =>
    items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            data-id={item.id}
            className={item.id === active ? styles.tocActive : undefined}
            aria-current={item.id === active ? "location" : undefined}
            onClick={onPick}
          >
            <span className={styles.tocNum}>{i + 1}.</span>
            {item.label}
          </a>
        </li>
      ));

  return (
    <>
      <nav className={styles.toc} aria-label="On this page">
        <p className={styles.tocTitle}>On this page</p>
        <ol className={styles.tocList} ref={listRef}>
          {links()}
        </ol>
      </nav>

      <details className={styles.mobileToc}>
        <summary>
          <span>On this page</span>
          <span className={styles.mobileTocCount}>{items.length} sections</span>
        </summary>
        <ol className={styles.tocList}>
          {/* Close the panel after jumping to a section */}
          {links((e) => e.currentTarget.closest("details")?.removeAttribute("open"))}
        </ol>
      </details>
    </>
  );
}

export function PrintButton() {
  return (
    <button type="button" className={styles.actionBtn} onClick={() => window.print()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6z" />
      </svg>
      Print or save as PDF
    </button>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`${styles.toTop} ${show ? styles.toTopShow : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
