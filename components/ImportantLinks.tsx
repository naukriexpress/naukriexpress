"use client";

import styles from "./ImportantLinks.module.css";

const ITEMS = [
  {
    label: "EPFO (PF) Login",
    mark: "PF",
    tone: "pf",
    href: "https://unifiedportal-mem.epfindia.gov.in/memberinterface/",
  },
  {
    label: "Aadhaar Services",
    mark: "UID",
    tone: "aadhaar",
    href: "https://myaadhaar.uidai.gov.in/",
  },
  {
    label: "PAN Card Apply",
    mark: "PAN",
    tone: "pan",
    href: "https://www.pan.utiitsl.com/",
  },
  {
    label: "Voter ID Apply (Form 6)",
    mark: "VOT",
    tone: "voter",
    href: "https://voters.eci.gov.in/",
  },
  {
    label: "E-Shram Card",
    mark: "eS",
    tone: "eshram",
    href: "https://eshram.gov.in/",
  },
  {
    label: "Maharashtra Govt. GR",
    mark: "GR",
    tone: "gr",
    href: "https://gr.maharashtra.gov.in/",
  },
  {
    label: "Scholarship (MAHADBT)",
    mark: "DBT",
    tone: "dbt",
    href: "https://mahadbt2.maharashtra.gov.in/",
  },
] as const;

export default function ImportantLinks() {
  return (
    <section className={styles.panel} aria-labelledby="important-links-title">
      <div className={styles.header}>
        <svg
          className={styles.headerIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.71-1.71" />
        </svg>
        <h2 id="important-links-title" className={styles.title}>
          Important Links
        </h2>
      </div>

      <nav className={styles.list} aria-label="Important government service links">
        {ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkRow}
          >
            <span className={`${styles.mark} ${styles[item.tone]}`} aria-hidden="true">
              {item.mark}
            </span>
            <span className={styles.label}>{item.label}</span>
            <svg
              className={styles.arrow}
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 3 5 5-5 5" />
            </svg>
          </a>
        ))}
      </nav>
    </section>
  );
}
