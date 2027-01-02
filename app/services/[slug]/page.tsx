import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AAPLE_SARKAR_SERVICES } from "@/data/aaple-sarkar-services";

type Props = { params: { slug: string } };

function findService(slug: string) {
  return AAPLE_SARKAR_SERVICES.find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService(params.slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name + " - Documents and Apply Online",
    description: "Required document checklist and official application link for " + service.name + " in Maharashtra.",
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = findService(params.slug);
  if (!service) notFound();

  return (
    <div className="container-page py-5 sm:py-7">
      <div className="mb-4">
        <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-brand-800 hover:underline">
          <span aria-hidden="true">←</span> All Government Services
        </Link>
      </div>

      <section className="rounded-2xl border border-brand-100 bg-white p-4 shadow-card sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-brand-700">{service.department}</p>
            <h1 className="font-display text-xl font-extrabold leading-tight text-ink-900 sm:text-2xl">{service.name}</h1>
            <p className="mt-2 text-sm text-ink-600">Maharashtra online service · Document checklist and official application</p>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-800">Official portal link</span>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={service.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-800"
          >
            Apply Now on Aaple Sarkar <span aria-hidden="true">↗</span>
          </a>
          {service.checklistUrl ? (
            <a
              href={service.checklistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 px-5 py-3 text-sm font-extrabold text-brand-800 transition hover:bg-brand-100"
            >
              View Official Checklist PDF ↗
            </a>
          ) : null}
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-ink-900/10 bg-white p-4 shadow-card sm:p-6">
        <div className="mb-4">
          <h2 className="font-display text-lg font-extrabold text-ink-900">Required Documents</h2>
          <p className="mt-1 text-sm text-ink-600">Review the categories below and confirm the final upload list on the official portal.</p>
        </div>

        {service.documents && service.documents.length > 0 ? (
          <div className="space-y-4">
            {service.documents.map((group) => (
              <div key={group.title} className="overflow-hidden rounded-xl border border-ink-900/10">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-brand-50 px-4 py-3">
                  <h3 className="text-sm font-extrabold text-ink-900">{group.title}</h3>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand-800">{group.rule}</span>
                </div>
                <ul className="grid gap-x-5 gap-y-2 p-4 sm:grid-cols-2">
                  {group.documents.map((document) => (
                    <li key={document} className="flex items-start gap-2 text-sm leading-5 text-ink-800">
                      <span className="mt-0.5 text-emerald-700" aria-hidden="true">✓</span>
                      <span>{document}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            A service-specific document list was not available in the public page extract for this entry. Do not rely on a generic list. Open the official details page to see the documents accepted for this exact service.
          </div>
        )}

        {service.documentNote ? (
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-950">
            <strong>Checklist note:</strong> {service.documentNote}
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={service.officialDetailUrl ?? service.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-ink-900/15 px-4 py-2 text-xs font-extrabold text-ink-800 transition hover:bg-ink-900/5"
          >
            View Official Service Details ↗
          </a>
          <a
            href="https://aaplesarkar.mahaonline.gov.in/en/CommonForm/ViewAllServices"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-ink-900/15 px-4 py-2 text-xs font-extrabold text-ink-800 transition hover:bg-ink-900/5"
          >
            Department Notified Services ↗
          </a>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <strong>Disclaimer:</strong> NaukriExpress is an independent information portal and is not affiliated with the Government of Maharashtra. This page is for guidance only. Final eligibility, acceptable documents, fees, timelines and application steps are determined by the concerned department and the official Aaple Sarkar portal.
      </section>
    </div>
  );
}
