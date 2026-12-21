import type { JobPosting } from "@/lib/types";

function computeBadge(
  job: Pick<JobPosting, "createdAt" | "dates" | "status" | "noticeDetailsPending">
) {
  if (job.noticeDetailsPending) {
    return { label: "Notice Awaited | सूचना प्रतीक्षित", className: "notice-awaited-badge" };
  }

  if (job.status === "expired") {
    return { label: "Expired | समाप्त", className: "bg-ink-900/10 text-ink-700" };
  }

  if (!job.dates.lastDate) {
    return { label: "Deadline Awaited | अंतिम तिथि प्रतीक्षित", className: "notice-awaited-badge" };
  }

  const now = new Date();
  const created = new Date(job.createdAt);
  const daysSincePosted = (now.getTime() - created.getTime()) / 86400000;

  const lastDate = new Date(job.dates.lastDate);
  const daysToClose = (lastDate.getTime() - now.getTime()) / 86400000;

  if (daysToClose <= 3) return { label: "Last Date Soon | अंतिम तिथि निकट", className: "last-date-soon-badge" };
  if (daysSincePosted <= 5) return { label: "New | नया", className: "new-status-badge" };
  return { label: "Open | खुला", className: "open-status-badge" };
}

export default function StatusBadge({
  job,
  hideLastDateSoon = false,
}: {
  job: Pick<JobPosting, "createdAt" | "dates" | "status" | "noticeDetailsPending">;
  hideLastDateSoon?: boolean;
}) {
  const badge = computeBadge(job);

  // The red deadline alert already communicates an urgent closing date.
  // Suppress only the duplicate "Last Date Soon | अंतिम तिथि निकट" badge in that case.
  if (hideLastDateSoon && badge.label === "Last Date Soon | अंतिम तिथि निकट") return null;

  return (
    <span className={`chip ${badge.className} border-transparent py-1 px-2.5 text-xs font-semibold`}>
      {badge.label}
    </span>
  );
}
