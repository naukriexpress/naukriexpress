import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MAHARASHTRA_SCHEMES } from "@/data/maharashtra-schemes";

type Props = { params: { slug: string } };

function findScheme(slug: string) {
  return MAHARASHTRA_SCHEMES.find((scheme) => scheme.slug === slug);
}

export function generateStaticParams() {
  return MAHARASHTRA_SCHEMES.map((scheme) => ({ slug: scheme.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const scheme = findScheme(params.slug);
  if (!scheme) return { title: "Scheme Not Found" };
  return {
    title: scheme.name + " — Eligibility, Documents & Apply Online",
    description: scheme.name + ": eligibility, benefits, documents, application process and official government links.",
  };
}

export default function SchemeDetailPage({ params }: Props) {
  const scheme = findScheme(params.slug);
  if (!scheme) notFound();

  const checklistTitle =
    scheme.documentStatus === "verified"
      ? "Documents listed from official scheme information"
      : scheme.documentStatus === "partial"
        ? "Available document checklist (partial)"
        : "Official document checklist not published in reviewed source";

  return (
    <div className="container-page py-5 sm:py-7">
      <div className="mb-4">
        <Link href="/schemes" className="inline-flex items-center gap-2 text-sm font-extrabold text-pink-800 hover:underline">
          <span aria-hidden="true">←</span> All Maharashtra Schemes
        </Link>
      </div>

      <section className="rounded-2xl border border-pink-100 bg-white p-4 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-pink-50 px-3 py-1 text-[11px] font-extrabold text-pink-800">{scheme.category}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700">{scheme.schemeLevel}</span>
        </div>
        <p className="mt-3 text-xs font-extrabold uppercase tracking-wide text-pink-800">{scheme.department}</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold leading-tight text-ink-900 sm:text-3xl">{scheme.name}</h1>
        <p className="mt-2 text-sm leading-6 text-ink-600">{scheme.audience}</p>

        <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">Scheme Benefit / योजनेचा लाभ</p>
          <p className="mt-1 text-sm font-semibold leading-6 text-emerald-950">{scheme.benefit}</p>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a href={scheme.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-800">
            {scheme.applyLabel} <span aria-hidden="true">↗</span>
          </a>
          <a href={scheme.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-pink-200 bg-pink-50 px-5 py-3 text-sm font-extrabold text-pink-900 transition hover:bg-pink-100">
            Official Scheme Details ↗
          </a>
        </div>
        <p className="mt-3 text-xs leading-5 text-ink-500">Application route: {scheme.applicationMode}</p>
        <p className="mt-1 text-xs font-bold text-ink-700">Current application note: {scheme.statusNote}</p>
      </section>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-ink-900/10 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="font-display text-lg font-extrabold text-ink-900">Eligibility / पात्रता</h2>
          <ul className="mt-3 space-y-2.5">
            {scheme.eligibility.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-sm leading-6 text-ink-800">
                <span className="mt-0.5 font-extrabold text-emerald-700" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-ink-900/10 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold text-ink-900">Required Documents / कागदपत्रे</h2>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${scheme.documentStatus === "verified" ? "bg-emerald-50 text-emerald-800" : scheme.documentStatus === "partial" ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-700"}`}>
              {scheme.documentStatus === "verified" ? "Official list reviewed" : scheme.documentStatus === "partial" ? "Partial list" : "Check official portal"}
            </span>
          </div>
          <p className="mt-2 text-xs font-bold leading-5 text-ink-600">{checklistTitle}</p>
          {scheme.documents.length > 0 ? (
            <ul className="mt-3 space-y-2.5">
              {scheme.documents.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-sm leading-5 text-ink-800">
                  <span className="mt-0.5 font-extrabold text-pink-700" aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950">
              विभागाच्या पाहिलेल्या सार्वजनिक माहितीत संपूर्ण service-specific checklist उपलब्ध नव्हती. चुकीची किंवा अंदाजे कागदपत्रे mandatory म्हणून देण्याऐवजी, अर्ज करण्यापूर्वी अधिकृत portal / संबंधित कार्यालयाकडून चालू यादी घ्या.
            </div>
          )}
          <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-700">
            <strong>Checklist note:</strong> {scheme.documentNote}
          </div>
        </section>
      </div>

      <section className="mt-5 rounded-2xl border border-ink-900/10 bg-white p-4 shadow-sm sm:p-5">
        <h2 className="font-display text-lg font-extrabold text-ink-900">Official Sources / अधिकृत संदर्भ</h2>
        <p className="mt-1 text-xs leading-5 text-ink-500">योजनेचे GR, विभागीय मार्गदर्शक सूचना आणि अधिकृत portal येथे तपासा.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {scheme.sources.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-lg border border-ink-900/10 px-3 py-3 text-xs font-bold text-brand-800 transition hover:border-brand-300 hover:bg-brand-50">
              <span>{source.label}</span><span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <strong>Disclaimer:</strong> NaukriExpress is an independent information portal and is not a Government of Maharashtra website. Benefit amount, eligibility, budget, application window, required documents and approvals are decided by the concerned government department. Scheme rules may change by GR. Check the latest official notification before making an application.
      </section>
    </div>
  );
}
