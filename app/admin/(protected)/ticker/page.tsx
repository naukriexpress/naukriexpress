"use client";

import { useEffect, useState } from "react";

type RunningLineItem = {
  id: string;
  text: string;
  href: string;
  isActive: boolean;
  sortOrder: number;
};

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `line-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function previewHref(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  if (value.startsWith("#")) return value;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  if (/^(?:www\.)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?::\d+)?(?:[/?#].*)?$/i.test(value)) {
    return "https://" + value;
  }
  if (/^https?:\/\//i.test(value)) return value;
  return "/" + value.replace(/^\/+/, "");
}

export default function AdminTickerPage() {
  const [items, setItems] = useState<RunningLineItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTicker() {
      try {
        const response = await fetch("/api/ticker?manage=1", { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Running line load failed");

        const loadedItems: RunningLineItem[] = Array.isArray(data.items)
          ? data.items.map((item: Partial<RunningLineItem>, index: number) => ({
              id: typeof item.id === "string" ? item.id : newId(),
              text: typeof item.text === "string" ? item.text : "",
              href: typeof item.href === "string" ? item.href : "",
              isActive: item.isActive !== false,
              sortOrder: Number.isFinite(item.sortOrder) ? Number(item.sortOrder) : index,
            }))
          : [];

        if (active) setItems(loadedItems);
      } catch (error) {
        if (active) {
          setMessage(error instanceof Error ? error.message : "Running line load nahi hua.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTicker();
    return () => { active = false; };
  }, []);

  function updateItem(id: string, patch: Partial<RunningLineItem>) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));
    setMessage("");
  }

  function addItem() {
    if (items.length >= 30) {
      setMessage("Maximum 30 running line messages add kar sakte hain.");
      return;
    }
    setItems((current) => [
      ...current,
      { id: newId(), text: "", href: "", isActive: true, sortOrder: current.length },
    ]);
    setMessage("");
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
    setMessage("");
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    setMessage("Message list se remove hua. Database se delete karne ke liye Save Running Line dabayein.");
  }

  async function saveItems() {
    setMessage("");
    const cleaned = items.map((item) => ({
      id: item.id,
      text: item.text.trim(),
      href: item.href.trim(),
      isActive: item.isActive,
    }));

    if (cleaned.some((item) => !item.text || item.text.length > 500)) {
      setMessage("Har message bharein aur 500 characters ke andar rakhein.");
      return;
    }
    if (cleaned.some((item) => !item.href)) {
      setMessage("Har message ke liye click hone wala URL bhi bharein.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/ticker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cleaned }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Running line save nahi hui.");

      setItems(Array.isArray(data.items) ? data.items : items);
      setMessage("Running line messages successfully save ho gaye!");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Running line save nahi hui.");
    } finally {
      setSaving(false);
    }
  }

  const visibleItems = items.filter((item) => item.isActive && item.text.trim());

  return (
    <div className="mx-auto max-w-5xl space-y-5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">Manage Running Line</h1>
          <p className="mt-1 text-sm text-ink-700/70">
            Homepage par Jobs by Category aur Highest Vacancy Jobs ke beech chalne wale clickable updates manage karein.
          </p>
        </div>
        <button
          type="button"
          onClick={addItem}
          disabled={loading || saving || items.length >= 30}
          className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
        >
          + Add Running Line
        </button>
      </div>

      <div className="rounded-xl2 border border-amber-200 bg-amber-50/70 p-4">
        <p className="text-sm font-semibold text-amber-950">
          Frontend placement: Jobs by Category ke just neeche, Highest Vacancy Jobs ke just upar.
        </p>
        <p className="mt-1 text-xs text-amber-900/80">
          Har message par click karne se uska saved URL open hoga. Show off karne par message public running line se hide rahega.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl2 border border-ink-900/10 bg-white p-5 text-sm text-ink-700/70">
          Running line messages load ho rahe hain...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl2 border border-dashed border-ink-900/20 bg-white p-8 text-center">
          <p className="font-semibold text-ink-900">Abhi koi running line message nahi hai.</p>
          <p className="mt-1 text-sm text-ink-700/70">“Add Running Line” par click karke pehla message aur URL add karein.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <section key={item.id} className="space-y-3 rounded-xl2 border border-ink-900/10 bg-white p-4 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink-900">Running Line {index + 1}</span>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => moveItem(item.id, -1)} disabled={index === 0 || saving} className="rounded-md border px-3 py-1.5 text-sm font-bold disabled:opacity-30" aria-label="Move up">↑</button>
                  <button type="button" onClick={() => moveItem(item.id, 1)} disabled={index === items.length - 1 || saving} className="rounded-md border px-3 py-1.5 text-sm font-bold disabled:opacity-30" aria-label="Move down">↓</button>
                  <button type="button" onClick={() => removeItem(item.id)} disabled={saving} className="rounded-md px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50">Delete</button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                <label className="block min-w-0">
                  <span className="mb-1 block text-xs font-bold text-ink-800">Message / Title *</span>
                  <input
                    value={item.text}
                    onChange={(event) => updateItem(item.id, { text: event.target.value })}
                    maxLength={500}
                    placeholder="e.g. IBPS Clerk 2026 – Online Application Started"
                    disabled={saving}
                    className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2.5 text-sm text-ink-900"
                  />
                  <span className="mt-1 block text-right text-[10px] text-ink-700/60">{item.text.length}/500</span>
                </label>

                <label className="block min-w-0">
                  <span className="mb-1 block text-xs font-bold text-ink-800">Click URL *</span>
                  <input
                    value={item.href}
                    onChange={(event) => updateItem(item.id, { href: event.target.value })}
                    placeholder="/jobs/example or official-site.gov.in"
                    disabled={saving}
                    className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2.5 text-sm text-ink-900"
                  />
                  <span className="mt-1 block text-[10px] text-ink-700/60">Internal: /jobs/example · External: official-site.gov.in (https:// auto-added)</span>
                  {item.href.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        const destination = previewHref(item.href);
                        if (destination) window.open(destination, "_blank", "noopener,noreferrer");
                      }}
                      disabled={saving}
                      className="mt-2 text-xs font-bold text-blue-700 underline underline-offset-2 hover:text-blue-900 disabled:opacity-50"
                    >
                      Test Link ↗
                    </button>
                  )}
                </label>

                <label className="flex cursor-pointer items-center gap-2 self-center rounded-lg border border-ink-900/10 px-3 py-2.5 text-sm font-semibold text-ink-800">
                  <input
                    type="checkbox"
                    checked={item.isActive}
                    onChange={(event) => updateItem(item.id, { isActive: event.target.checked })}
                    disabled={saving}
                    className="h-4 w-4 rounded"
                  />
                  Show
                </label>
              </div>
            </section>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={saveItems}
          disabled={loading || saving}
          className="rounded-lg bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Running Line"}
        </button>
        <span role="status" className="text-sm font-medium text-ink-700/80">{message}</span>
      </div>

      <section className="rounded-xl2 border border-ink-900/10 bg-white p-4">
        <h2 className="mb-3 text-sm font-bold text-ink-900">Preview — Active Messages</h2>
        {visibleItems.length ? (
          <div className="flex flex-wrap gap-2">
            {visibleItems.map((item) => (
              <span key={item.id} className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-blue-900">
                {item.text}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-700/60">No active messages. Show checkbox on karke Save karein.</p>
        )}
      </section>
    </div>
  );
}
