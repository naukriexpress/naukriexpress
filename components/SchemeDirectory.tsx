"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { MaharashtraScheme, SchemeCategory } from "@/data/maharashtra-schemes";

const CATEGORIES: Array<{ value: SchemeCategory; title: string; subtitle: string }> = [
  { value: "Women & Girls", title: "Women & Girls", subtitle: "महिला व मुली" },
  { value: "Children & Mothers", title: "Children & Mothers", subtitle: "माता व बालकल्याण" },
  { value: "Students & Scholarships", title: "Students & Scholarships", subtitle: "विद्यार्थी व शिष्यवृत्ती" },
  { value: "Senior Citizens", title: "Senior Citizens", subtitle: "ज्येष्ठ नागरिक" },
  { value: "Farmers", title: "Farmers", subtitle: "शेतकरी" },
  { value: "Health & Medical", title: "Health & Medical", subtitle: "आरोग्य" },
  { value: "Disability & Social Security", title: "Disability & Social Security", subtitle: "दिव्यांग व सामाजिक सुरक्षा" },
  { value: "Food & Basic Needs", title: "Food & Basic Needs", subtitle: "अन्न व मूलभूत गरजा" },
  { value: "Youth & Employment", title: "Youth & Employment", subtitle: "युवा व रोजगार" },
];

function checklistLabel(scheme: MaharashtraScheme) {
  if (scheme.documentStatus === "verified") return "Documents listed";
  if (scheme.documentStatus === "partial") return "Partial checklist";
  return "Official checklist required";
}

export default function SchemeDirectory({ schemes }: { schemes: MaharashtraScheme[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return schemes.filter((scheme) => {
      const categoryMatch = category === "All" || scheme.category === category;
      const searchable = [
        scheme.name, scheme.department, scheme.audience, scheme.benefit,
        scheme.category, ...scheme.tags
      ].join(" ").toLocaleLowerCase();
      return categoryMatch && (!term || searchable.includes(term));
    });
  }, [schemes, query, category]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const scheme of schemes) counts.set(scheme.category, (counts.get(scheme.category) ?? 0) + 1);
    return counts;
  }, [schemes]);

  return (
    <div className="container-page py-5 sm:py-7">
      <section className="overflow-hidden rounded-2xl border border-pink-100 bg-gradient-to-r from-[#57233d] via-[#813653] to-[#a34e70] p-5 text-white shadow-card sm:p-7">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-pink-100">Maharashtra Government Welfare Schemes</p>
        <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">महाराष्ट्र शासनाच्या योजना</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-pink-50">
          महिलांपासून विद्यार्थ्यांपर्यंत, ज्येष्ठ नागरिक, शेतकरी, दिव्यांग आणि इतर पात्र लाभार्थ्यांसाठी योजना, पात्रता, लाभ, कागदपत्रे आणि अधिकृत अर्ज दुवे.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-white/95">
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">{schemes.length} curated schemes</span>
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">{categoryCounts.size} categories</span>
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">Reviewed: 02 Jan 2027</span>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-ink-900/10 bg-white p-3 shadow-card sm:p-4" aria-label="Search schemes">
        <label className="block">
          <span className="mb-1.5 block text-xs font-extrabold text-ink-700">Search Scheme / योजना शोधा</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Ladki Bahin, scholarship, farmer, pension..."
            className="h-12 w-full rounded-xl border border-ink-900/15 bg-white px-3 text-sm text-ink-900 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
          />
        </label>
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setCategory("All")}
            aria-pressed={category === "All"}
            className={`rounded-full border px-3 py-2 text-xs font-extrabold transition ${category === "All" ? "border-[#7e3152] bg-[#7e3152] text-white" : "border-ink-900/15 bg-white text-ink-700 hover:bg-pink-50"}`}
          >
            All Schemes ({schemes.length})
          </button>
          {CATEGORIES.map((item) => (
            <button
              type="button"
              key={item.value}
              onClick={() => setCategory(item.value)}
              aria-pressed={category === item.value}
              className={`rounded-full border px-3 py-2 text-xs font-extrabold transition ${category === item.value ? "border-[#7e3152] bg-[#7e3152] text-white" : "border-ink-900/15 bg-white text-ink-700 hover:bg-pink-50"}`}
            >
              {item.title} ({categoryCounts.get(item.value) ?? 0})
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs font-bold text-ink-600" aria-live="polite">Showing {filtered.length} of {schemes.length} schemes</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setCategory("All"); }}
            className="rounded-lg border border-ink-900/15 px-3 py-1.5 text-xs font-bold text-ink-700 hover:bg-ink-900/5"
          >
            Clear filters
          </button>
        </div>
      </section>

      <section className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((scheme) => (
          <article key={scheme.slug} className="flex min-w-0 flex-col rounded-2xl border border-ink-900/10 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-pink-200 hover:shadow-card">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-pink-50 px-2.5 py-1 text-[10px] font-extrabold text-pink-800">{scheme.category}</span>
              <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-600">{scheme.schemeLevel}</span>
            </div>
            <h2 className="mt-3 font-display text-base font-extrabold leading-6 text-ink-900">{scheme.name}</h2>
            <p className="mt-1 text-[11px] font-semibold text-ink-500">{scheme.department}</p>
            <div className="mt-3 rounded-xl bg-[#fbf5f7] p-3">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-pink-800">Who can benefit?</p>
              <p className="mt-1 text-xs leading-5 text-ink-800">{scheme.audience}</p>
            </div>
            <p className="mt-3 line-clamp-3 text-xs leading-5 text-ink-700">{scheme.benefit}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${scheme.documentStatus === "verified" ? "bg-emerald-50 text-emerald-800" : scheme.documentStatus === "partial" ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-700"}`}>
                {checklistLabel(scheme)}
              </span>
              <Link href={"/schemes/" + scheme.slug} className="inline-flex items-center gap-1 text-xs font-extrabold text-pink-800 hover:underline">
                View Details <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      {filtered.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-ink-900/20 bg-white p-8 text-center">
          <p className="font-extrabold text-ink-800">No matching schemes found</p>
          <p className="mt-1 text-sm text-ink-500">Try another keyword or select All Schemes.</p>
        </div>
      ) : null}

      <section className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <strong>Accuracy note:</strong> This is a curated directory, not a complete government master list. Schemes are spread across state departments and central portals. Where the department has not published a complete public document checklist, the detail page says so rather than guessing. Confirm the latest GR, eligibility, amount, application window and document list with the concerned department before applying.
      </section>
    </div>
  );
}
