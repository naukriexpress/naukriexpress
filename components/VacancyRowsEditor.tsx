"use client";

import { useState } from "react";
import type { VacancyRow } from "@/lib/types";

type EditableVacancyRow = VacancyRow & {
  applyOnline?: string;
};

export default function VacancyRowsEditor({
  defaultRows,
}: {
  defaultRows?: VacancyRow[];
}) {
  const [rows, setRows] = useState<EditableVacancyRow[]>(
    defaultRows && defaultRows.length > 0
      ? defaultRows.map((row) => ({
          ...row,
          applyOnline:
            (row as EditableVacancyRow).applyOnline || "",
          qualification: row.qualification || "",
        }))
      : [{ post: "", category: "", count: 0, applyOnline: "", qualification: "" }]
  );

  const totalPositions = rows.reduce(
    (sum, row) => sum + Math.max(0, Number(row.count) || 0),
    0
  );

  function updateRow(
    index: number,
    patch: Partial<EditableVacancyRow>
  ) {
    setRows((previous) =>
      previous.map((row, i) =>
        i === index ? { ...row, ...patch } : row
      )
    );
  }

  function addRow() {
    setRows((previous) => [
      ...previous,
      { post: "", category: "", count: 0, applyOnline: "", qualification: "" },
    ]);
  }

  function removeRow(index: number) {
    setRows((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  const inputClass =
    "w-full min-w-0 rounded-md border border-ink-900/15 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none";

  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-ink-900">
        Post Details
      </label>

      <p className="mb-3 text-xs text-ink-700/70">
        Enter every trade/post name and qualification in English. Hindi will appear directly below each value on the public detail page.
      </p>

      <div className="space-y-3">
        {rows.map((row, index) => (
          <div key={index} className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border border-ink-900/10 bg-ink-900/[0.02] p-3 sm:grid-cols-2 lg:grid-cols-6">
            <div className="flex items-center justify-between sm:col-span-2 lg:col-span-6">
              <span className="text-xs font-extrabold uppercase tracking-wide text-ink-700/60">Post row {index + 1}</span>
              <button
                type="button"
                onClick={() => removeRow(index)}
                className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>

            <label className="min-w-0 sm:col-span-2 lg:col-span-2">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Job Title / Trade (English) *</span>
              <input
                type="text"
                name="vacancy_post"
                value={row.post}
                onChange={(event) => updateRow(index, { post: event.target.value })}
                placeholder="Apprentice (Electrician)"
                className={inputClass}
                required
              />
            </label>

            <label className="min-w-0 sm:col-span-2 lg:col-span-2">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Required Qualification (English)</span>
              <input
                type="text"
                name="vacancy_qualification"
                value={row.qualification || ""}
                onChange={(event) => updateRow(index, { qualification: event.target.value })}
                placeholder="10th Pass / ITI in Fitter"
                className={inputClass}
              />
            </label>

            <label className="min-w-0">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Total positions *</span>
              <input
                type="number"
                name="vacancy_count"
                min="0"
                step="1"
                value={row.count}
                onChange={(event) => updateRow(index, { count: Math.max(0, Math.floor(Number(event.target.value) || 0)) })}
                className={inputClass}
                required
              />
            </label>

            <label className="min-w-0 sm:col-span-2 lg:col-span-1">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Apply Online Link</span>
              <input
                type="url"
                name="vacancy_applyOnline"
                value={row.applyOnline || ""}
                onChange={(event) => updateRow(index, { applyOnline: event.target.value })}
                placeholder="https://..."
                className={inputClass}
              />
            </label>
            <input type="hidden" name="vacancy_category" value={row.category || ""} />
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={addRow}
          className="rounded-lg border border-brand-600 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
        >
          + Add Row
        </button>

        <div className="rounded-lg bg-green-50 px-4 py-2.5 text-sm font-bold text-green-800">
          Total Seats:{" "}
          {new Intl.NumberFormat("hi-IN").format(totalPositions)}
        </div>
      </div>
    </div>
  );
}
