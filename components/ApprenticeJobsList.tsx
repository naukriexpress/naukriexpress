"use client";

import { useState } from "react";
import Link from "next/link";
import CompactJobRow from "@/components/CompactJobRow";
import type { JobPosting } from "@/lib/types";
import { getDaysUntilDate, getIndiaTodayDate } from "@/lib/deadline";

const PAGE_SIZE = 24;

function compareApprenticeDeadlines(a: JobPosting, b: JobPosting, today: string): number {
  const daysA = getDaysUntilDate(a.dates.lastDate, today);
  const daysB = getDaysUntilDate(b.dates.lastDate, today);
  if (daysA === null && daysB !== null) return 1;
  if (daysA !== null && daysB === null) return -1;
  if (daysA !== null && daysB !== null) {
    const activeA = daysA >= 0;
    const activeB = daysB >= 0;
    if (activeA !== activeB) return activeA ? -1 : 1;
    if (activeA && activeB && daysA !== daysB) return daysA - daysB;
    if (!activeA && !activeB && daysA !== daysB) return daysB - daysA;
  }
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}

export default function ApprenticeJobsList({
  initialJobs,
  total,
}: {
  initialJobs: JobPosting[];
  total: number;
}) {
  const [jobs, setJobs] = useState(initialJobs);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const hasMore = jobs.length < total;

  async function loadMore() {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    setError(false);
    try {
      const nextPage = page + 1;
      const response = await fetch(
        `/api/jobs?status=published&sort=closing_soon&page=${nextPage}&pageSize=${PAGE_SIZE}&jobType=apprenticeship`,
        { cache: "default" }
      );
      if (!response.ok) throw new Error("Apprentice jobs could not be loaded");
      const result = await response.json() as { data?: JobPosting[] };
      if (!Array.isArray(result.data)) throw new Error("Unexpected jobs response");
      const today = getIndiaTodayDate();
      setJobs((previous) => [...previous, ...result.data!].sort((a, b) =>
        compareApprenticeDeadlines(a, b, today)
      ));
      setPage(nextPage);
    } catch {
      setError(true);
    } finally {
      setLoadingMore(false);
    }
  }

  const today = getIndiaTodayDate();
  const sortedJobs = [...jobs].sort((a, b) => compareApprenticeDeadlines(a, b, today));

  return (
    <section className="mt-6" aria-live="polite">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-700/70">
          Showing {jobs.length.toLocaleString("en-IN")} of {total.toLocaleString("en-IN")} apprentice recruitments
        </p>
        <Link href="/jobs?jobType=apprenticeship" className="shrink-0 rounded-lg border border-brand-600 px-3 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-50">
          Browse in Jobs
        </Link>
      </div>

      {sortedJobs.length === 0 ? (
        <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-ink-900">No Apprentice Recruitment Available</h2>
          <p className="mt-2 text-sm text-ink-700/70">Published Apprentice recruitments will appear here.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {sortedJobs.map((job) => <CompactJobRow key={job.id} job={job} />)}
        </div>
      )}

      {error && (
        <p className="mt-4 text-center text-sm font-medium text-red-600">
          More posts could not be loaded. Please try again.
        </p>
      )}

      {hasMore && (
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={loadingMore}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-800 disabled:cursor-wait disabled:opacity-65"
          >
            {loadingMore ? "Loading..." : error ? "Retry Loading More" : "Load More Apprentice Posts"}
          </button>
        </div>
      )}
    </section>
  );
}
