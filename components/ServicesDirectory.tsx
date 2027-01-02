"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { AapleSarkarService } from "@/data/aaple-sarkar-services";

export default function ServicesDirectory({ services }: { services: AapleSarkarService[] }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All Departments");

  const departments = useMemo(
    () => ["All Departments", ...Array.from(new Set(services.map((item) => item.department))).sort((a, b) => a.localeCompare(b))],
    [services]
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return services.filter((item) => {
      const matchesDepartment = department === "All Departments" || item.department === department;
      const matchesQuery = !term || item.name.toLocaleLowerCase().includes(term) || item.department.toLocaleLowerCase().includes(term);
      return matchesDepartment && matchesQuery;
    });
  }, [services, query, department]);

  const grouped = useMemo(() => {
    const result = new Map<string, AapleSarkarService[]>();
    for (const item of filtered) {
      const current = result.get(item.department) ?? [];
      current.push(item);
      result.set(item.department, current);
    }
    return Array.from(result.entries());
  }, [filtered]);

  return (
    <div className="container-page py-5 sm:py-7">
      <section className="overflow-hidden rounded-2xl border border-brand-100 bg-gradient-to-r from-[#173e36] to-[#285d51] p-5 text-white shadow-card sm:p-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-100">Maharashtra Government Services</p>
        <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Certificates, Forms & Online Services</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-emerald-50">
          Find a service by name or department, check the available document checklist and continue to the official Aaple Sarkar portal.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-white/90">
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">{services.length} listed services</span>
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">{departments.length - 1} departments</span>
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5">Independent information directory</span>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-ink-900/10 bg-white p-3 shadow-card sm:p-4" aria-label="Search and filter services">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(230px,320px)]">
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-ink-700">Search online service</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search caste, income, birth, driving licence..."
              className="h-11 w-full rounded-xl border border-ink-900/15 bg-white px-3 text-sm text-ink-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-ink-700">Department</span>
            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="h-11 w-full rounded-xl border border-ink-900/15 bg-white px-3 text-sm text-ink-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            >
              {departments.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold text-ink-600" aria-live="polite">
            Showing {filtered.length} of {services.length} services
          </p>
          <button
            type="button"
            onClick={() => { setQuery(""); setDepartment("All Departments"); }}
            className="rounded-lg border border-ink-900/15 px-3 py-1.5 text-xs font-bold text-ink-700 transition hover:bg-brand-50"
          >
            Clear filters
          </button>
        </div>
      </section>

      <div className="mt-6 space-y-6">
        {grouped.length > 0 ? grouped.map(([name, items]) => (
          <section key={name} aria-label={name}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-display text-base font-extrabold text-ink-900 sm:text-lg">{name}</h2>
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-800">{items.length} services</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  href={"/services/" + item.slug}
                  className="group flex min-h-[74px] items-center gap-3 rounded-xl border border-ink-900/10 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                      <path d="M14 3v6h5M9 13h7M9 17h7" />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-5 text-ink-900 group-hover:text-brand-800">{item.name}</span>
                    <span className="mt-1 block text-[11px] font-semibold text-ink-500">View documents & apply details</span>
                  </span>
                  <span className="shrink-0 text-xl font-semibold text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-brand-700" aria-hidden="true">›</span>
                </Link>
              ))}
            </div>
          </section>
        )) : (
          <div className="rounded-xl border border-dashed border-ink-900/20 bg-white p-8 text-center">
            <p className="font-bold text-ink-800">No matching services found</p>
            <p className="mt-1 text-sm text-ink-500">Try another service name or select All Departments.</p>
          </div>
        )}
      </div>

      <section className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <strong>Important:</strong> NaukriExpress is an independent information portal, not a Government of Maharashtra website. Document requirements, fees, service availability and timelines can change. Confirm the current checklist on the official Aaple Sarkar page before submitting.
        <div className="mt-2">
          <a href="https://aaplesarkar.mahaonline.gov.in/en/Login/Login" target="_blank" rel="noopener noreferrer" className="font-extrabold underline underline-offset-2">Open official Aaple Sarkar portal ↗</a>
        </div>
      </section>
    </div>
  );
}
