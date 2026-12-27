"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import type { HomePanelData } from "@/lib/homepage-panels";
import styles from "./HomepageQuickUpdates.module.css";

type PanelKey = "admitCards" | "results" | "syllabus" | "education" | "answerKey" | "scholarship";
type AllItemsKey =
  | "allAdmitCards"
  | "allResults"
  | "allSyllabus"
  | "allEducation"
  | "allAnswerKey"
  | "allScholarship";

const EMPTY_SEARCH: Record<PanelKey, string> = {
  admitCards: "",
  results: "",
  syllabus: "",
  education: "",
  answerKey: "",
  scholarship: "",
};

const GROUPS: Array<{
  key: PanelKey;
  allKey: AllItemsKey;
  title: string;
  href: string;
  icon: "card" | "result" | "book" | "education" | "answerKey" | "scholarship";
}> = [
  { key: "admitCards", allKey: "allAdmitCards", title: "Admit Card", href: "/admit-card", icon: "card" },
  { key: "results", allKey: "allResults", title: "Results", href: "/results", icon: "result" },
  { key: "syllabus", allKey: "allSyllabus", title: "Syllabus", href: "/syllabus", icon: "book" },
  { key: "education", allKey: "allEducation", title: "Education", href: "/education", icon: "education" },
  { key: "answerKey", allKey: "allAnswerKey", title: "Answer Key", href: "/answer-key", icon: "answerKey" },
  { key: "scholarship", allKey: "allScholarship", title: "Scholarship", href: "/scholarship", icon: "scholarship" },
];

function GroupIcon({ kind }: { kind: (typeof GROUPS)[number]["icon"] }) {
  const common = {
    className: styles.headingIcon,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (kind === "card") {
    return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>;
  }
  if (kind === "result") {
    return <svg {...common}><path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5v1a4 4 0 0 0 4 4M16 6h3v1a4 4 0 0 1-4 4M12 11v5m-4 5 4-2 4 2-1-5H9l-1 5Z" /></svg>;
  }
  if (kind === "book") {
    return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" /><path d="M4 6h13M8 8h7M8 12h7" /></svg>;
  }
  if (kind === "education") {
    return <svg {...common}><path d="m3 9 9-5 9 5-9 5-9-5Z" /><path d="M7 12v4c3 2 7 2 10 0v-4M21 9v6" /></svg>;
  }
  if (kind === "answerKey") {
    return <svg {...common}><path d="M8 3h8l4 4v14H4V3h4Z" /><path d="M14 3v5h6M8 12h8M8 16h5" /><path d="m9 8 1.5 1.5L13 7" /></svg>;
  }
  return <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M8.5 11 7 21l5-2 5 2-1.5-10" /><path d="m10 8 1.3 1.3L14 6.5" /></svg>;
}

export default function HomepageQuickUpdates({
  initialData,
  initialLoadFailed = false,
}: {
  initialData: HomePanelData | null;
  initialLoadFailed?: boolean;
}) {
  const [data, setData] = useState<HomePanelData | null>(initialData);
  const [failed, setFailed] = useState(initialLoadFailed);
  const [draftQueries, setDraftQueries] = useState<Record<PanelKey, string>>(EMPTY_SEARCH);
  const [activeQueries, setActiveQueries] = useState<Record<PanelKey, string>>(EMPTY_SEARCH);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/homepage-panels", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Homepage updates could not be loaded");
        return response.json();
      })
      .then((payload: HomePanelData) => {
        setData(payload);
        setFailed(false);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") setFailed(true);
      });
    return () => controller.abort();
  }, []);

  function applySearch(event: FormEvent<HTMLFormElement>, key: PanelKey) {
    event.preventDefault();
    setActiveQueries((current) => ({
      ...current,
      [key]: draftQueries[key].trim(),
    }));
  }

  function updateDraft(key: PanelKey, value: string) {
    setDraftQueries((current) => ({ ...current, [key]: value }));
    if (!value.trim()) {
      setActiveQueries((current) => ({ ...current, [key]: "" }));
    }
  }

  return (
    <aside className={styles.panels} aria-label="Admit cards, results, syllabus, education, answer key and scholarship updates">
      {GROUPS.map((group) => {
        const defaultItems = data?.[group.key] ?? [];
        const allItems = data?.[group.allKey] ?? defaultItems;
        const query = activeQueries[group.key].toLocaleLowerCase();
        const visibleItems = query
          ? allItems.filter((item) => item.title.toLocaleLowerCase().includes(query))
          : defaultItems.slice(0, 4);

        return (
          <section
            key={group.key}
            className={styles.panel}
            aria-labelledby={"home-panel-" + group.key}
          >
            <div className={styles.header}>
              <div className={styles.headingContent}>
                <GroupIcon kind={group.icon} />
                <h2 id={"home-panel-" + group.key} className={styles.headingTitle}>
                  {group.title}
                </h2>
              </div>
            </div>

            <form
              className={styles.searchForm}
              role="search"
              onSubmit={(event) => applySearch(event, group.key)}
            >
              <label htmlFor={"homepage-search-" + group.key} className={styles.srOnly}>
                Search {group.title}
              </label>
              <div className={styles.searchField}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={styles.searchIcon}
                >
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  id={"homepage-search-" + group.key}
                  type="search"
                  value={draftQueries[group.key]}
                  onChange={(event) => updateDraft(group.key, event.target.value)}
                  placeholder={"Search " + group.title + "..."}
                  autoComplete="off"
                  className={styles.searchInput}
                />
              </div>
              <button type="submit" className={styles.searchButton}>
                Search
              </button>
            </form>

            <div className={styles.rows} aria-live="polite">
              {data === null && !failed ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className={styles.skeletonRow} aria-hidden="true">
                    <span className={styles.skeletonText} />
                  </div>
                ))
              ) : visibleItems.length > 0 ? (
                visibleItems.map((item) => (
                  <Link key={item.id} href={item.href} className={styles.updateRow}>
                    <span className={styles.updateTitle}>{item.title}</span>
                    <span className={styles.rowArrow} aria-hidden="true">›</span>
                  </Link>
                ))
              ) : (
                <p className={styles.emptyState}>
                  {failed && !data
                    ? "Updates could not be loaded."
                    : query
                      ? "No matching " + group.title + " found."
                      : "New updates will appear here."}
                </p>
              )}
            </div>

            <div className={styles.footer}>
              <Link href={group.href} className={styles.viewAll}>
                View All <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        );
      })}
    </aside>
  );
}
