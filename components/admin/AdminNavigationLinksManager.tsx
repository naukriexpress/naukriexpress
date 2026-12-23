"use client";

import { useEffect, useState } from "react";

type StaticLink = { label: string; href: string };
type DynamicLink = {
  id: string;
  label: string;
  href: string;
  isActive: boolean;
  sortOrder?: number;
};

export default function AdminNavigationLinksManager({
  staticLinks,
}: {
  staticLinks: StaticLink[];
}) {
  const [items, setItems] = useState<DynamicLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/site-navigation-links?manage=1", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Database links could not be loaded.");
        return data;
      })
      .then((data: { items?: DynamicLink[] }) => {
        if (active) setItems(Array.isArray(data.items) ? data.items : []);
      })
      .catch((error: unknown) => {
        if (active) setNotice(error instanceof Error ? error.message : "Database links could not be loaded.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  function updateItem(id: string, patch: Partial<DynamicLink>) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));
    setNotice("");
  }

  function addItem() {
    setItems((current) => [
      ...current,
      { id: crypto.randomUUID(), label: "", href: "", isActive: true },
    ]);
    setNotice("");
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    setNotice("Removed from the list. Click Save to delete it from the database.");
  }

  function moveItem(id: string, direction: -1 | 1) {
    setItems((current) => {
      const index = current.findIndex((item) => item.id === id);
      const nextIndex = index + direction;
      if (index < 0 || nextIndex < 0 || nextIndex >= current.length) return current;
      const next = [...current];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
    setNotice("");
  }

  async function saveItems() {
    const cleaned = items.map((item) => ({
      id: item.id,
      label: item.label.trim(),
      href: item.href.trim(),
      isActive: item.isActive !== false,
    }));

    if (cleaned.some((item) => !item.label || item.label.length > 60 || !item.href)) {
      setNotice("Har link ka label aur URL bharein. Label 60 characters tak hona chahiye.");
      return;
    }

    setSaving(true);
    setNotice("");
    try {
      const response = await fetch("/api/site-navigation-links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cleaned }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Links could not be saved.");
      setItems(Array.isArray(data.items) ? data.items : items);
      setNotice("Additional navigation links database mein save ho gaye.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Links save nahi hue.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-ink-900">Manage Homepage Navigation</h1>
        <p className="mt-1 text-sm text-ink-700/70">
          Existing 7 main links GitHub JSON se load hote hain. Yahan se aage add hone wale extra links database mein save honge.
        </p>
      </header>

      <section className="space-y-3 rounded-xl2 border border-ink-900/10 bg-white p-5 shadow-card">
        <div>
          <h2 className="font-display text-lg font-bold text-ink-900">Fixed Links — GitHub</h2>
          <p className="mt-1 text-xs text-ink-700/60">Read-only · Homepage par database request ke bina render hote hain.</p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {staticLinks.map((item) => (
            <div key={item.href} className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-emerald-100 bg-emerald-50/60 px-3 py-2.5">
              <span className="truncate text-sm font-semibold text-ink-900">{item.label}</span>
              <span className="shrink-0 text-[11px] font-semibold text-emerald-700">GitHub</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-xl2 border border-ink-900/10 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-ink-900">Additional Links — Database</h2>
            <p className="mt-1 text-xs text-ink-700/60">Ye links fixed 7 links ke baad homepage par dikhenge.</p>
          </div>
          <button
            type="button"
            onClick={addItem}
            disabled={loading || saving || items.length >= 50}
            className="rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-800 disabled:opacity-50"
          >
            + Add New Link
          </button>
        </div>

        {loading ? (
          <p className="rounded-lg border border-ink-900/10 p-4 text-sm text-ink-700/70">Database links load ho rahe hain...</p>
        ) : items.length === 0 ? (
          <p className="rounded-lg border border-dashed border-ink-900/20 p-5 text-sm text-ink-700/70">
            Abhi koi extra link nahi hai. Naya section add karne ke liye “Add New Link” dabayein.
          </p>
        ) : (
          <div className="space-y-3">
            {items.map((item, index) => (
              <div key={item.id} className="space-y-3 rounded-lg border border-ink-900/10 p-3 sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-ink-700">Additional Link {index + 1}</span>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => moveItem(item.id, -1)} disabled={index === 0 || saving} className="rounded-md border px-2 py-1 text-xs disabled:opacity-30" aria-label="Move link up">↑</button>
                    <button type="button" onClick={() => moveItem(item.id, 1)} disabled={index === items.length - 1 || saving} className="rounded-md border px-2 py-1 text-xs disabled:opacity-30" aria-label="Move link down">↓</button>
                    <button type="button" onClick={() => removeItem(item.id)} disabled={saving} className="rounded-md px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50">Remove</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-ink-800">Link Name</span>
                    <input
                      value={item.label}
                      maxLength={60}
                      onChange={(event) => updateItem(item.id, { label: event.target.value })}
                      placeholder="e.g. New Admissions"
                      disabled={saving}
                      className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2.5 text-sm text-ink-900"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-ink-800">Page URL</span>
                    <input
                      value={item.href}
                      onChange={(event) => updateItem(item.id, { href: event.target.value })}
                      placeholder="/admissions or https://example.com"
                      disabled={saving}
                      className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2.5 text-sm text-ink-900"
                    />
                  </label>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink-800">
                  <input type="checkbox" checked={item.isActive} onChange={(event) => updateItem(item.id, { isActive: event.target.checked })} disabled={saving} className="h-4 w-4 rounded" />
                  Show on homepage
                </label>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-ink-900/10 pt-4">
          <button
            type="button"
            onClick={saveItems}
            disabled={loading || saving}
            className="rounded-lg bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Database Links"}
          </button>
          <span role="status" className="text-sm text-ink-700/70">{notice}</span>
        </div>
      </section>
    </div>
  );
}
