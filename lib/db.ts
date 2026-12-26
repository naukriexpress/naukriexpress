import { cache } from "react";
import * as local from "./db.local";
import type { HomepageCustomNavigationLink, HomepageJobSummary, JobFilters, JobPosting } from "./types";
import expiredJobsArchive from "@/data/expired-jobs-archive.json";
import expiredApprenticesArchive from "@/data/expired-apprentices-archive.json";

// Whenever DATABASE_URL is present (e.g. set in Vercel or .env.local from
// your Supabase connection string), every function below reads/writes
// PostgreSQL via lib/db.pg.ts, so jobs added through the admin panel persist
// permanently. Without it, the app transparently falls back to the local
// JSON file (lib/db.local.ts) so `npm run dev` still works immediately
// after a fresh unzip with zero setup.
//
// lib/db.pg.ts is only imported when actually needed (dynamic import) so
// the `pg` package and a live DATABASE_URL are never required just to run
// the app locally with the JSON store.

function usePg(): boolean {
  return !!process.env.DATABASE_URL;
}

export const slugify = local.slugify;

const EXPIRED_ARCHIVE = [
  ...(expiredJobsArchive as JobPosting[]),
  ...(expiredApprenticesArchive as JobPosting[]),
];

function withExpiredArchive(liveJobs: JobPosting[]): JobPosting[] {
  const liveSlugs = new Set(liveJobs.map((job) => job.slug));
  return [...liveJobs, ...EXPIRED_ARCHIVE.filter((job) => !liveSlugs.has(job.slug))];
}

export async function getAllJobsRaw(): Promise<JobPosting[]> {
  if (usePg()) return (await import("./db.pg")).getAllJobsRaw();
  return local.getAllJobsRaw();
}

export async function getAllPublicJobsRaw(): Promise<JobPosting[]> {
  return withExpiredArchive(await getAllJobsRaw());
}

export async function getJobById(id: string): Promise<JobPosting | undefined> {
  if (usePg()) return (await import("./db.pg")).getJobById(id);
  return local.getJobById(id);
}

// Reuse the same per-request lookup between generateMetadata and the page body.
export const getJobBySlug = cache(async (slug: string): Promise<JobPosting | undefined> => {
  const liveJob = usePg()
    ? await (await import("./db.pg")).getJobBySlug(slug)
    : local.getJobBySlug(slug);
  return liveJob ?? EXPIRED_ARCHIVE.find((job) => job.slug === slug);
});

export async function getHomepageCustomNavigationLinks(): Promise<HomepageCustomNavigationLink[]> {
  if (usePg()) return (await import("./db.pg")).getHomepageCustomNavigationLinks();
  return [];
}

export async function getHomepageJobSummaries(): Promise<HomepageJobSummary[]> {
  if (usePg()) return (await import("./db.pg")).getHomepageJobSummaries();

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const jobs = await local.getAllJobsRaw();
  return jobs
    .filter((job) => job.status === "published" && job.dates.lastDate !== undefined && job.dates.lastDate >= today)
    .map((job) => ({
      id: job.id,
      slug: job.slug,
      title: job.title,
      organization: job.organization,
      jobType: job.jobType,
      status: job.status,
      noticeDetailsPending: job.noticeDetailsPending,
      totalVacancies: job.totalVacancies,
      vacancyBreakdown: job.vacancyBreakdown.map((row) => ({ count: row.count })),
      dates: { lastDate: job.dates.lastDate },
    }));
}

export async function incrementViews(id: string): Promise<void> {
  if (usePg()) return (await import("./db.pg")).incrementViews(id);
  return local.incrementViews(id);
}

export async function queryJobs(
  filters: JobFilters
): Promise<{ results: JobPosting[]; total: number }> {
  if (filters.includeExpired && !filters.status) {
    return local.queryJobsFromList(withExpiredArchive(await getAllJobsRaw()), filters);
  }
  if (usePg()) return (await import("./db.pg")).queryJobs(filters);
  return local.queryJobs(filters);
}

export async function getStats() {
  if (usePg()) return (await import("./db.pg")).getStats();
  return local.getStats();
}

export async function recordSiteVisit(): Promise<void> {
  if (usePg()) return (await import("./db.pg")).recordSiteVisit();
  local.recordSiteVisit();
}

export async function createJob(
  input: Omit<JobPosting, "id" | "slug" | "createdAt" | "updatedAt" | "views">
): Promise<JobPosting> {
  if (usePg()) return (await import("./db.pg")).createJob(input);
  return local.createJob(input);
}

export async function updateJob(
  id: string,
  input: Partial<JobPosting>
): Promise<JobPosting | undefined> {
  if (usePg()) return (await import("./db.pg")).updateJob(id, input);
  return local.updateJob(id, input);
}

export async function deleteJob(id: string): Promise<boolean> {
  if (usePg()) return (await import("./db.pg")).deleteJob(id);
  return local.deleteJob(id);
}

export async function getDistinctStates(): Promise<string[]> {
  if (usePg()) return (await import("./db.pg")).getDistinctStates();
  return local.getDistinctStates();
}

export type TodayDashboardStats = {
  newJobs24h: number;
  totalJobPosts: number;
  officialUpdates24h: number;
  totalOfficialUpdates: number;
  closingThisWeek: number;
  openJobsNow: number;
};

export async function getTodayDashboardStats(): Promise<TodayDashboardStats> {
  if (usePg()) return (await import("./db.pg")).getTodayDashboardStats();

  const jobs = await local.getAllJobsRaw();
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const [year, month, day] = today.split("-").map(Number);
  const weekEnd = new Date(Date.UTC(year, month - 1, day + 7)).toISOString().slice(0, 10);
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const publicJobs = jobs.filter((job) => job.status === "published" || job.status === "expired");
  const openJobs = jobs.filter(
    (job) => job.status === "published" && (!job.dates.lastDate || job.dates.lastDate >= today)
  );

  return {
    newJobs24h: openJobs.filter((job) => new Date(job.createdAt).getTime() >= cutoff).length,
    totalJobPosts: publicJobs.length,
    officialUpdates24h: 0,
    totalOfficialUpdates: 0,
    closingThisWeek: openJobs.filter(
      (job) => Boolean(job.dates.lastDate) && job.dates.lastDate! >= today && job.dates.lastDate! <= weekEnd
    ).length,
    openJobsNow: openJobs.length,
  };
}

export async function getHeaderData(): Promise<{
  closingToday: number;
  liveJobs: number;
  states: string[];
}> {
  if (usePg()) return (await import("./db.pg")).getHeaderData();

  const jobTypes = ["government", "private", "contract", "internship"] as const;
  const [{ total: closingToday }, { total: liveJobs }, states] = await Promise.all([
    local.queryJobs({
      status: "published",
      lastDate: "today",
      pageSize: 1,
      jobType: [...jobTypes],
    }),
    local.queryJobs({
      status: "published",
      pageSize: 1,
      jobType: [...jobTypes],
    }),
    Promise.resolve(local.getDistinctStates()),
  ]);

  return { closingToday, liveJobs, states };
}
