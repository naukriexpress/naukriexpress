import type { Metadata } from "next";
import Link from "next/link";
import { getAllJobsRaw, getStats } from "@/lib/db";
import { deleteJobAction, toggleExpiredAction, toggleFeaturedAction } from "@/lib/actions";

export const metadata: Metadata = { title: "Manage Jobs", robots: { index: false, follow: false } };

const STATUS_FILTERS = [
  { value: "all", label: "All Jobs" },
  { value: "published", label: "Published" },
  { value: "expired", label: "Expired" },
  { value: "draft", label: "Draft" },
  { value: "scheduled", label: "Scheduled" },
] as const;

const SORT_OPTIONS = [
  { value: "newest", label: "Recently Added" },
  { value: "oldest", label: "Oldest Added" },
  { value: "last_date_soonest", label: "Last Date: Soonest First" },
  { value: "last_date_latest", label: "Last Date: Latest First" },
] as const;

type StatusFilter = (typeof STATUS_FILTERS)[number]["value"];
type SortOption = (typeof SORT_OPTIONS)[number]["value"];

function statusPill(status: string) {
  const map: Record<string, string> = {
    published: "bg-leaf-50 text-leaf-600",
    draft: "bg-ink-900/5 text-ink-700",
    scheduled: "bg-brand-50 text-brand-700",
    expired: "bg-red-50 text-red-600",
  };
  return map[status] || "bg-ink-900/5 text-ink-700";
}

function compareCreatedAt(a: { createdAt: string }, b: { createdAt: string }, sort: SortOption) {
  const difference = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  return sort === "oldest" ? -difference : difference;
}

function compareLastDate(
  a: { dates: { lastDate?: string }; createdAt: string },
  b: { dates: { lastDate?: string }; createdAt: string },
  sort: SortOption
) {
  const aDate = a.dates.lastDate ? new Date(a.dates.lastDate).getTime() : Number.NaN;
  const bDate = b.dates.lastDate ? new Date(b.dates.lastDate).getTime() : Number.NaN;
  const aHasDate = Number.isFinite(aDate);
  const bHasDate = Number.isFinite(bDate);

  // Keep jobs without an announced deadline at the bottom for either date sort.
  if (!aHasDate && !bHasDate) return compareCreatedAt(a, b, "newest");
  if (!aHasDate) return 1;
  if (!bHasDate) return -1;

  const difference = sort === "last_date_soonest" ? aDate - bDate : bDate - aDate;
  return difference || compareCreatedAt(a, b, "newest");
}

export default async function ManageJobsPage({
  searchParams,
}: {
  searchParams: { created?: string; updated?: string; status?: string; sort?: string };
}) {
  const [allJobs, stats] = await Promise.all([getAllJobsRaw(), getStats()]);
  const regularJobs = allJobs.filter((job) => job.jobType !== "apprenticeship");

  const statusFilter: StatusFilter = STATUS_FILTERS.some((item) => item.value === searchParams.status)
    ? (searchParams.status as StatusFilter)
    : "all";
  const sortOption: SortOption = SORT_OPTIONS.some((item) => item.value === searchParams.sort)
    ? (searchParams.sort as SortOption)
    : "newest";

  const statusCounts: Record<StatusFilter, number> = {
    all: regularJobs.length,
    published: regularJobs.filter((job) => job.status === "published").length,
    expired: regularJobs.filter((job) => job.status === "expired").length,
    draft: regularJobs.filter((job) => job.status === "draft").length,
    scheduled: regularJobs.filter((job) => job.status === "scheduled").length,
  };

  const filteredJobs = statusFilter === "all"
    ? regularJobs
    : regularJobs.filter((job) => job.status === statusFilter);

  const jobs = [...filteredJobs].sort((a, b) =>
    sortOption === "newest" || sortOption === "oldest"
      ? compareCreatedAt(a, b, sortOption)
      : compareLastDate(a, b, sortOption)
  );

  function filterHref(filter: StatusFilter) {
    const params = new URLSearchParams();
    if (filter !== "all") params.set("status", filter);
    if (sortOption !== "newest") params.set("sort", sortOption);
    const query = params.toString();
    return query ? `/admin/jobs?${query}` : "/admin/jobs";
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-900">Manage Jobs</h1>
          <p className="text-sm text-ink-700/70 mt-1">
            Showing {jobs.length} of {regularJobs.length} job postings
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-lg border border-ink-900/10 bg-white px-3 py-2 shadow-card">
            <p className="text-[11px] font-semibold text-ink-700/70">Total Website Visitors</p>
            <p className="font-display text-lg font-bold leading-tight text-ink-900">
              {stats.totalVisitors.toLocaleString("en-IN")}
            </p>
          </div>
          <Link href="/admin/jobs/new" className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
            + Add New Job
          </Link>
        </div>
      </div>

      {(searchParams.created || searchParams.updated) && (
        <div className="mb-4 rounded-lg bg-leaf-50 px-4 py-2.5 text-sm font-medium text-leaf-600">
          {searchParams.created ? "Job published successfully." : "Job updated successfully."}
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl2 border border-ink-900/10 bg-white p-3 shadow-card">
        <div className="flex flex-wrap items-center gap-2" aria-label="Filter jobs by status">
          {STATUS_FILTERS.map((filter) => {
            const active = statusFilter === filter.value;
            return (
              <Link
                key={filter.value}
                href={filterHref(filter.value)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-ink-900/10 bg-white text-ink-700 hover:border-brand-600/40 hover:bg-brand-50"
                }`}
              >
                {filter.label}
                <span className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                  active ? "bg-white/20 text-white" : "bg-ink-900/5 text-ink-700/70"
                }`}>
                  {statusCounts[filter.value]}
                </span>
              </Link>
            );
          })}
        </div>

        <form action="/admin/jobs" method="get" className="flex flex-wrap items-center gap-2">
          {statusFilter !== "all" && <input type="hidden" name="status" value={statusFilter} />}
          <label htmlFor="jobs-sort" className="text-xs font-semibold text-ink-700/70">
            Sort by
          </label>
          <select
            id="jobs-sort"
            name="sort"
            defaultValue={sortOption}
            className="min-w-[190px] rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-xs text-ink-900 outline-none focus:border-brand-600"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <button type="submit" className="rounded-lg bg-ink-900 px-3 py-2 text-xs font-semibold text-white hover:bg-ink-800">
            Apply
          </button>
          {(statusFilter !== "all" || sortOption !== "newest") && (
            <Link href="/admin/jobs" className="rounded-lg border border-ink-900/15 px-3 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-900/5">
              Reset
            </Link>
          )}
        </form>
      </div>

      <div className="overflow-x-auto rounded-xl2 border border-ink-900/10 bg-white shadow-card">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="border-b border-ink-900/10 bg-ink-900/[0.02] text-left text-xs uppercase tracking-wide text-ink-700/60">
              <th className="px-4 py-3 font-semibold">Job Title</th>
              <th className="px-4 py-3 font-semibold">Organization</th>
              <th className="px-4 py-3 font-semibold">Last Date</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Views</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-b border-ink-900/5 last:border-0">
                <td className="px-4 py-3 max-w-[260px]">
                  <p className="font-medium text-ink-900 truncate">{job.title}</p>
                  {job.featured && <span className="text-[11px] font-semibold text-saffron-600">★ Featured</span>}
                </td>
                <td className="px-4 py-3 text-ink-700 max-w-[180px] truncate">{job.organization}</td>
                <td className="px-4 py-3 text-ink-700 whitespace-nowrap">
                  {job.dates.lastDate ? new Date(job.dates.lastDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "Not announced"}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold capitalize ${statusPill(job.status)}`}>
                    {job.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-700">{job.views}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
                    <Link href={`/jobs/${job.slug}`} target="_blank" className="rounded-md border border-ink-900/15 px-2.5 py-1.5 text-xs font-medium text-ink-700 hover:bg-ink-900/5">
                      View
                    </Link>
                    <Link href={`/admin/jobs/${job.id}/edit`} className="rounded-md border border-brand-600 px-2.5 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-50">
                      Edit
                    </Link>
                    <form action={toggleFeaturedAction}>
                      <input type="hidden" name="id" value={job.id} />
                      <button type="submit" className="rounded-md border border-saffron-500 px-2.5 py-1.5 text-xs font-medium text-saffron-600 hover:bg-saffron-50">
                        {job.featured ? "Unfeature" : "Feature"}
                      </button>
                    </form>
                    <form action={toggleExpiredAction}>
                      <input type="hidden" name="id" value={job.id} />
                      <button type="submit" className="rounded-md border border-ink-900/15 px-2.5 py-1.5 text-xs font-medium text-ink-700 hover:bg-ink-900/5">
                        {job.status === "expired" ? "Reopen" : "Mark Expired"}
                      </button>
                    </form>
                    <form action={deleteJobAction}>
                      <input type="hidden" name="id" value={job.id} />
                      <button type="submit" className="rounded-md border border-red-300 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-ink-700/70">
                  {statusFilter === "all"
                    ? "No regular job posts yet. Apprentice posts are available under Manage Apprentice."
                    : `No ${statusFilter} jobs found.`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
