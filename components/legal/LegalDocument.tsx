import Link from "next/link";
import ContactButton from "@/components/contact/ContactButton";
import { LEGAL_DOCS, LEGAL_STATUS, type Block, type LegalDoc } from "@/lib/legal";
import LegalToc, { BackToTop, PrintButton } from "./LegalToc";
import RichText, { plainText } from "./RichText";
import styles from "./Legal.module.css";

const draft = LEGAL_STATUS === "draft";

function Text({ text }: { text: string }) {
  return <RichText text={text} highlightPlaceholders={draft} />;
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className={styles.p}>
          <Text text={block.text} />
        </p>
      );
    case "h3":
      return (
        <h3 className={styles.h3}>
          <Text text={block.text} />
        </h3>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className={block.type === "ul" ? styles.ul : styles.ol}>
          {block.items.map((item, i) => (
            <li key={i}>
              <Text text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "note":
      return (
        <p className={styles.note}>
          <Text text={block.text} />
        </p>
      );
    case "table": {
      // Multi-row tables read as "label → details", so the first column is emphasised.
      const labelled = block.rows.length > 1;
      return (
        <div className={styles.tableWrap}>
          <table className={`${styles.table} ${labelled ? styles.labelled : ""}`}>
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} data-label={block.head[c]}>
                      <Text text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

export default function LegalDocument({ doc }: { doc: LegalDoc }) {
  const toc = doc.sections.map((s) => ({ id: s.id, label: plainText(s.title) }));

  return (
    <article className={styles.page}>
      <header className={styles.head}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/legal">Legal</Link>
            </li>
            <li aria-current="page">{doc.shortTitle}</li>
          </ol>
        </nav>

        <h1 className={styles.title}>{doc.title}</h1>
        <p className={styles.subtitle}>{doc.subtitle}</p>

        <dl className={styles.meta}>
          <div>
            <dt>Effective date</dt>
            <dd>
              <Text text={doc.effectiveDate} />
            </dd>
          </div>
          <div>
            <dt>Last updated</dt>
            <dd>
              <Text text={doc.lastUpdated} />
            </dd>
          </div>
        </dl>

        <div className={styles.headBar}>
          <nav className={styles.tabs} aria-label="Legal documents">
            {LEGAL_DOCS.map((d) => (
              <Link
                key={d.slug}
                href={`/legal/${d.slug}`}
                className={d.slug === doc.slug ? styles.tabActive : undefined}
                aria-current={d.slug === doc.slug ? "page" : undefined}
              >
                {d.shortTitle}
              </Link>
            ))}
          </nav>
          <PrintButton />
        </div>
      </header>

      {draft && (
        <div className={styles.draftNotice} role="note">
          <strong>Draft – under legal review.</strong> This document is being finalised with our lawyers and the
          Rwanda Utilities Regulatory Authority (RURA). <mark className={styles.placeholder}>Highlighted</mark> details
          will be completed before Ridons launches.
        </div>
      )}

      <div className={styles.layout}>
        <aside className={styles.aside}>
          <LegalToc items={toc} />
        </aside>

        <div className={styles.body}>
          <section className={styles.summary} aria-labelledby="summary-title">
            <h2 id="summary-title" className={styles.summaryTitle}>
              {doc.summaryTitle}
            </h2>
            <ul>
              {doc.summary.map((s, i) => (
                <li key={i}>
                  <Text text={s} />
                </li>
              ))}
            </ul>
          </section>

          {doc.sections.map((section, i) => (
            <section key={section.id} id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`} className={styles.h2}>
                <span className={styles.num}>{i + 1}.</span>
                <span>
                  <Text text={section.title} />
                </span>
              </h2>
              {section.blocks.map((block, b) => (
                <BlockView key={b} block={block} />
              ))}
            </section>
          ))}

          <aside className={styles.help}>
            <div>
              <h2 className={styles.helpTitle}>Questions about this document?</h2>
              <p>Our team is happy to explain anything in plain words.</p>
            </div>
            <ContactButton reason="General inquiry" className={`${styles.helpBtn} shine`}>
              Contact us
            </ContactButton>
          </aside>
        </div>
      </div>

      <BackToTop />
    </article>
  );
}
