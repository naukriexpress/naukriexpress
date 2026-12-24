import Link from "next/link";
import type { Metadata } from "next";
import HighestVacancySections from "@/components/HighestVacancySections";
import RunningTicker from "@/components/RunningTicker";
import fixedSectionLinks from "@/data/homepage-static-section-links.json";
import { getHomepageCustomNavigationLinks } from "@/lib/db";

const SITE_URL = "https://www.naukriexpress.space";

// Homepage job highlights are rendered from a short-lived server cache so
// the visitor receives real job rows in the initial HTML rather than waiting
// for a large client-side /api/jobs download.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "NaukriExpress | Latest Government & Private Jobs in India" },
  description:
    "NaukriExpress is an independent job update portal for government jobs, private jobs, Maharashtra vacancies, apprenticeships, admit cards, results and recruitment alerts across India.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    siteName: "NaukriExpress",
    title: "NaukriExpress | Latest Government & Private Jobs in India",
    description:
      "Explore government jobs, private vacancies, Maharashtra recruitment, apprenticeships, admit cards, results and recruitment updates on NaukriExpress.",
    url: `${SITE_URL}/`,
  },
  twitter: {
    card: "summary",
    title: "NaukriExpress | Latest Government & Private Jobs in India",
    description:
      "Government jobs, private vacancies, apprenticeships, admit cards and recruitment updates across India.",
  },
};

export default async function HomePage() {
  // The seven fixed links are imported from GitHub JSON and never queried from Supabase.
  // Only admin-added links are fetched from the separate custom-navigation table.
  const customSectionLinks = await getHomepageCustomNavigationLinks();
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NaukriExpress",
    alternateName: ["Naukri Express", "naukriexpress.space"],
    url: `${SITE_URL}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* Clickable latest updates line sits between Jobs by Category and Highest Vacancy Jobs. */}
      <RunningTicker />

      {/* Highlight the currently open recruitments with the most confirmed vacancies. */}
      <HighestVacancySections />

      {/* Primary section links: descriptive HTML anchors help visitors and search engines navigate the site. */}
      <section className="container-page mt-6 mb-8" aria-labelledby="explore-naukriexpress-heading">
        <div className="rounded-xl2 border border-brand-100 bg-brand-50 p-4 sm:p-6">
          <h2 id="explore-naukriexpress-heading" className="mb-1 font-display text-xl font-bold text-ink-900">
            Explore NaukriExpress
          </h2>
          <p className="mb-4 text-sm text-ink-700">
            Quick access to recruitment, apprenticeship, entrance exam and student update sections.
          </p>
          <nav aria-label="NaukriExpress main sections" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {[
              { label: "Highest Vacancy Jobs", href: "/#highest-vacancy-heading" },
              { label: "Highest Vacancy Apprentice", href: "/#highest-vacancy-apprentice-heading" },
              { label: "Latest Jobs", href: "/jobs" },
              { label: "Apprenticeship", href: "/apprentice" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg border border-brand-100 bg-white px-3 py-3 text-center text-sm font-semibold text-ink-800 shadow-sm transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                {item.label}
              </Link>
            ))}
            {fixedSectionLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg border border-brand-100 bg-white px-3 py-3 text-center text-sm font-semibold text-ink-800 shadow-sm transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                {item.label}
              </Link>
            ))}
            {customSectionLinks.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="rounded-lg border border-brand-100 bg-white px-3 py-3 text-center text-sm font-semibold text-ink-800 shadow-sm transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
