"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { HomepageJobSummary } from "@/lib/types";
import { getDaysUntilDate, getIndiaTodayDate } from "@/lib/deadline";
import { hasPendingVacancyDetails } from "@/lib/jobMarkers";

const CARD_TONES = ["blue"] as const;

function getVerifiedVacancyCount(job: HomepageJobSummary): number {
  const pending = hasPendingVacancyDetails({
    noticeDetailsPending: job.noticeDetailsPending,
    totalVacancies: job.totalVacancies,
    vacancyBreakdownCounts: job.vacancyBreakdown.map((row) => row.count),
  });

  if (pending || job.noticeDetailsPending) return 0;

  const rowTotal = job.vacancyBreakdown.reduce(
    (sum, row) => sum + Math.max(0, Number(row.count) || 0),
    0
  );

  return Math.max(Math.max(0, Number(job.totalVacancies) || 0), rowTotal);
}

function getJobIcon(job: HomepageJobSummary): string {
  const name = `${job.title} ${job.organization}`.toLowerCase();
  if (/railway|\brrb\b|train|locomotive/.test(name)) return "🚆";
  if (/police|crpf|army|defence|defense|itbp|assam rifles|coast guard/.test(name)) return "🛡️";
  if (/bank|nicl|lic\b|insurance/.test(name)) return "🏦";
  if (/apprentice|apprenticeship|trainee/.test(name)) return "🎓";
  if (/hospital|health|aiims|medical/.test(name)) return "🏥";
  if (/teacher|teaching|school|university|college/.test(name)) return "🎓";
  return "🏛️";
}

function formatVacancies(value: number): string {
  return value.toLocaleString("en-IN");
}

function formatLastDate(value?: string): string {
  if (!value) return "Not announced";
  const [year, month, day] = value.slice(0, 10).split("-");
  return year && month && day ? `${day}/${month}/${year.slice(-2)}` : "—";
}

function getCountdownCopy(daysLeft: number): { accessible: string } {
  if (daysLeft <= 0) return { accessible: "Last date is today" };
  if (daysLeft === 1) return { accessible: "1 day remaining" };
  return { accessible: \`\${daysLeft} days remaining\` };
}

/** Sample 1: wide, red outlined two-line deadline pill. */
function CountdownCircle({
  daysLeft,
  tone,
  lastDate,
  compact = false,
}: {
  daysLeft: number;
  tone: (typeof CARD_TONES)[number];
  lastDate: string;
  compact?: boolean;
}) {
  const countdown = getCountdownCopy(daysLeft);
  const heading = daysLeft <= 0 ? "ENDS" : "ENDS IN";
  const remaining = daysLeft <= 0
    ? "TODAY"
    : daysLeft === 1
      ? "1 DAY"
      : \`\${daysLeft} DAYS\`;

  return (
    <span
      className={\`highest-vacancy-countdown highest-vacancy-countdown-pill \${compact ? "is-compact" : "is-regular"} \${daysLeft === 0 ? "deadline-today-bubble" : ""}\`}
      data-tone={tone}
      data-deadline-today={daysLeft === 0 ? "true" : "false"}
      data-urgent={daysLeft <= 3 ? "true" : "false"}
      aria-label={countdown.accessible}
      title={\`Last date: \${lastDate}\`}
    >
      <span className="highest-vacancy-countdown-kicker">{heading}</span>
      <strong className="highest-vacancy-countdown-days">{remaining}</strong>
    </span>
  );
}

function VacancyButtonSkeleton() {
  return (
    <div
      className="flex h-[58px] items-center gap-2 rounded-xl border border-ink-900/10 bg-white px-2 shadow-card sm:gap-3 sm:px-3"
      aria-hidden="true"
    >
      <div className="h-8 w-8 shrink-0 rounded-full bg-brand-50 sm:h-9 sm:w-9" />
      <div className="h-4 min-w-0 flex-1 rounded bg-ink-900/10" />
      <div className="h-6 w-16 shrink-0 rounded-full bg-brand-100" />
      <div className="h-8 w-[76px] shrink-0 rounded-full bg-brand-100 sm:h-10 sm:w-[94px]" />
    </div>
  );
}

export default function HighestVacancyApprentice({
  jobs,
  loadFailed,
}: {
  jobs: HomepageJobSummary[] | null;
  loadFailed: boolean;
}) {
  const [today, setToday] = useState(getIndiaTodayDate);

  // Keep deadlines accurate if a visitor leaves the homepage open across midnight IST.
  useEffect(() => {
    const interval = window.setInterval(() => setToday(getIndiaTodayDate()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const topJobs = useMemo(() => {
    if (!jobs) return [];

    return jobs
      .filter((job) => {
        if (job.jobType !== "apprenticeship" || job.status !== "published" || job.noticeDetailsPending) return false;
        const vacancies = getVerifiedVacancyCount(job);
        const daysLeft = getDaysUntilDate(job.dates.lastDate, today);
        // Keep the item visible through its published last date; hide it from the next day.
        return vacancies > 0 && daysLeft !== null && daysLeft >= 0;
      })
      // Put applications closing today first; otherwise preserve the existing
      // API/admin order (stable sort).
      .sort((a, b) => {
        const aToday = getDaysUntilDate(a.dates.lastDate, today) === 0 ? 0 : 1;
        const bToday = getDaysUntilDate(b.dates.lastDate, today) === 0 ? 0 : 1;
        return aToday - bToday;
      });
  }, [jobs, today]);

  if (loadFailed || (jobs && topJobs.length === 0)) return null;

  return (
    <section className="min-w-0" aria-labelledby="highest-vacancy-apprentice-heading">
      <div className="highest-vacancy-panel rounded-2xl border border-brand-100 bg-brand-50/70 p-3 shadow-card sm:p-3.5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="highest-vacancy-icon grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-100 text-xl"
              aria-hidden="true"
            >
              🏆
            </span>
            <div className="min-w-0">
              <h2
                id="highest-vacancy-apprentice-heading"
                className="highest-vacancy-heading font-display text-lg font-black tracking-tight text-ink-900 sm:text-xl"
              >
                Highest Vacancy Apprentice
              </h2>
            </div>
          </div>
          <span
            className="highest-vacancy-count shrink-0 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-700 shadow-sm"
            aria-live="polite"
          >
            {jobs ? `${topJobs.length} Jobs` : "Loading…"}
          </span>
        </div>

        <div className="flex flex-col gap-2" aria-busy={!jobs}>
          {jobs
            ? topJobs.map((job, index) => {
                const vacancies = getVerifiedVacancyCount(job);
                const daysLeft = getDaysUntilDate(job.dates.lastDate, today) ?? 0;
                const countdown = getCountdownCopy(daysLeft);
                const tone = CARD_TONES[index % CARD_TONES.length];
                return (
                  <Link
                    key={job.id}
                    href={`/jobs/${job.slug}`}
                    aria-label={`View details for ${job.title}; ${formatVacancies(vacancies)} vacancies; last date ${formatLastDate(job.dates.lastDate)}; ${countdown.accessible}`}
                    title={`View details for ${job.title} — ${formatVacancies(vacancies)} vacancies — Last date: ${formatLastDate(job.dates.lastDate)}`}
                    className="highest-vacancy-card group flex min-h-[58px] h-auto w-full min-w-0 items-center !gap-1.5 rounded-xl border !px-2 !py-2 transition-all duration-200 focus-visible:outline-offset-4 sm:!gap-2 sm:!px-3"
                    data-tone={tone}
                  >
                    <span className="sm:hidden">
                      <CountdownCircle
                        daysLeft={daysLeft}
                        tone={tone}
                        lastDate={job.dates.lastDate || "Not announced"}
                        compact
                      />
                    </span>
                    <span className="hidden sm:grid lg:hidden !h-9 !w-9 shrink-0 place-items-center rounded-full text-xl" data-tone={tone} aria-hidden="true">
                      {getJobIcon(job)}
                    </span>
                    <span className="hidden lg:inline-flex shrink-0 items-center">
                      <CountdownCircle daysLeft={daysLeft} tone={tone} lastDate={job.dates.lastDate || "Not announced"} />
                    </span>
                    <span className={`min-w-0 flex-1 highest-vacancy-job-title whitespace-normal break-words text-base font-extrabold leading-snug ${daysLeft === 0 ? "text-red-700" : "text-ink-900"}`}>
                      {job.title}
                    </span>
                    <span className="ml-auto flex shrink-0 flex-col items-end justify-center gap-1 sm:hidden">
                      <span className={`highest-vacancy-post-badge inline-flex items-center rounded-full px-2 py-1 text-[10px] font-extrabold ${daysLeft === 0 ? "text-red-700" : ""}`} data-tone={tone}>
                        {formatVacancies(vacancies)}
                      </span>
                      <span className={`inline-flex items-center rounded-md border px-2 py-1 text-[10px] font-bold leading-none ${daysLeft === 0 ? "border-red-300 bg-red-50 text-red-700" : "border-ink-900/10 bg-white text-ink-800"}`}>
                        {formatLastDate(job.dates.lastDate)}
                      </span>
                    </span>
                    <span className="hidden sm:inline-flex lg:hidden shrink-0 items-center">
                      <span
                        className="highest-vacancy-post-badge highest-vacancy-row-post inline-flex shrink-0 items-center rounded-full !px-2 !py-1 !text-[10px] font-extrabold sm:!text-xs"
                        data-tone={tone}
                      >
                        {formatVacancies(vacancies)} Posts
                      </span>
                    </span>
                    <span className="hidden sm:inline-flex lg:hidden shrink-0 items-center rounded-md border border-ink-900/10 bg-white px-2 py-1 text-[9px] font-bold leading-none text-ink-800 sm:text-[11px]">
                      {formatLastDate(job.dates.lastDate)}
                    </span>
                    <span className="hidden sm:inline-flex lg:hidden">
                      <CountdownCircle
                        daysLeft={daysLeft}
                        tone={tone}
                        lastDate={job.dates.lastDate || "Not announced"}
                      />
                    </span>
                    <span className="hidden lg:flex shrink-0 flex-col items-end justify-center gap-1">
                      <span className="highest-vacancy-post-badge highest-vacancy-row-post inline-flex items-center rounded-full !px-2.5 !py-1.5 !text-xs font-extrabold" data-tone={tone} aria-label={formatVacancies(vacancies) + " vacancies"}>
                        {formatVacancies(vacancies)}
                      </span>
                      <span className={`inline-flex items-center rounded-md border px-2 py-1 text-[10px] font-bold leading-none ${daysLeft === 0 ? "border-red-300 bg-red-50 text-red-700" : "border-ink-900/10 bg-white text-ink-800"}`}>
                        {formatLastDate(job.dates.lastDate).replace(/\//g, "-")}
                      </span>
                    </span>
                  </Link>
                );
              })
            : Array.from({ length: 6 }).map((_, index) => (
                <VacancyButtonSkeleton key={index} />
              ))}
        </div>
      </div>
    </section>
  );
}
