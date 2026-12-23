import Link from "next/link";
import type { TodayDashboardStats } from "@/lib/db";

function number(value: number) {
  return value.toLocaleString("en-IN");
}

export default function TodayNaukriExpress({
  stats,
}: {
  stats: TodayDashboardStats | null;
}) {
  const cards = [
    {
      value: stats ? number(stats.newJobs24h) : "—",
      label: "New Jobs",
      note: stats ? `${number(stats.totalJobPosts)} total job posts` : "Live data unavailable",
      href: "/jobs?sort=latest",
      tone: "blue",
    },
    {
      value: stats ? number(stats.officialUpdates24h) : "—",
      label: "Admit Cards, Results & Keys",
      note: stats ? `${number(stats.totalOfficialUpdates)} total official updates` : "Live data unavailable",
      href: "/admit-card",
      tone: "blue",
    },
    {
      value: stats ? number(stats.closingThisWeek) : "—",
      label: "Closing This Week",
      note: "Application deadlines · next 7 days",
      href: "/jobs?lastDate=week",
      tone: "orange",
    },
    {
      value: stats ? number(stats.openJobsNow) : "—",
      label: "Open Jobs Now",
      note: "Published · not yet expired",
      href: "/jobs",
      tone: "blue",
    },
  ] as const;

  return (
    <section className="today-nx-dashboard" aria-labelledby="today-nx-title">
      <div className="today-nx-heading">
        <h2 id="today-nx-title">Today on NaukriExpress.space</h2>
        <span className="today-nx-live">LIVE</span>
      </div>

      <div className="today-nx-grid">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className={`today-nx-card today-nx-card--${card.tone}`}
          >
            <strong className="today-nx-value">{card.value}</strong>
            <span className="today-nx-label">{card.label}</span>
            <span className="today-nx-note">{card.note}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
