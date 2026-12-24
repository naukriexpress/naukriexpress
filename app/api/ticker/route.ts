import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { getPool } from "@/lib/pgClient";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const SETTING_KEY = "running_ticker";
const LEGACY_ITEMS_PREFIX = "ticker-items:v1:";
const RUNNING_LINES_PREFIX = "naukriexpress-running-lines:v2:";

type RunningLine = {
  id: string;
  text: string;
  href: string;
  isActive: boolean;
  sortOrder: number;
};

function normalizeHref(input: string): string | null {
  const value = input.trim();
  if (!value || value.length > 1000 || /[\\r\\n]/.test(value)) return null;

  // Internal pages can be entered as /jobs/example or jobs/example.
  if (value.startsWith("#")) return value;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(value) && !/^(?:www\\.)?(?:[a-z0-9-]+\\.)+[a-z]{2,}(?::\\d+)?(?:[/?#].*)?$/i.test(value)) {
    const path = value.replace(/^\\/+/, "");
    return path && !path.includes("\\") ? `/${path}` : null;
  }

  // Accept domains pasted without a protocol and repair the common https:/ typo.
  const repaired = value.replace(/^(https?):\\/(?!\\/)/i, "$1://");
  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(repaired)
    ? repaired
    : `https://${repaired}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function decodeRunningLines(value?: string): RunningLine[] {
  if (!value) return [];

  if (value.startsWith(RUNNING_LINES_PREFIX)) {
    try {
      const parsed: unknown = JSON.parse(value.slice(RUNNING_LINES_PREFIX.length));
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item): item is RunningLine =>
          Boolean(
            item &&
            typeof item.id === "string" &&
            typeof item.text === "string" &&
            typeof item.href === "string" &&
            typeof item.isActive === "boolean"
          )
        )
        .map((item, index) => ({
          id: item.id,
          text: item.text.trim(),
          href: item.href.trim(),
          isActive: item.isActive,
          sortOrder: Number.isFinite(item.sortOrder) ? Number(item.sortOrder) : index,
        }))
        .filter((item) => item.text);
    } catch {
      return [];
    }
  }

  // Backward compatibility for the previous ticker manager, which saved strings only.
  const legacyItems = value.startsWith(LEGACY_ITEMS_PREFIX)
    ? (() => {
        try {
          const parsed: unknown = JSON.parse(value.slice(LEGACY_ITEMS_PREFIX.length));
          return Array.isArray(parsed)
            ? parsed.filter((item): item is string => typeof item === "string")
            : [];
        } catch {
          return [];
        }
      })()
    : [value];

  return legacyItems
    .map((text, index) => ({
      id: `legacy-${index + 1}`,
      text: text.trim(),
      href: "",
      isActive: true,
      sortOrder: index,
    }))
    .filter((item) => item.text);
}

function sorted(items: RunningLine[]) {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function GET(request: Request) {
  try {
    const manage = new URL(request.url).searchParams.get("manage") === "1";
    if (manage && !(await getSession())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const pool = getPool();
    const result = await pool.query(
      "SELECT setting_value FROM site_settings WHERE setting_key = $1 LIMIT 1",
      [SETTING_KEY]
    );
    const allItems = sorted(decodeRunningLines(result.rows[0]?.setting_value));
    const items = manage ? allItems : allItems.filter((item) => item.isActive);

    return NextResponse.json(
      { items, text: items.map((item) => item.text).join("  •  ") },
      {
        headers: {
          "Cache-Control": manage ? "private, no-store" : "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Running line GET error:", error);
    return NextResponse.json({ error: "Running line load failed" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!(await getSession())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    if (!Array.isArray(body.items) || body.items.length > 30) {
      return NextResponse.json({ error: "Add up to 30 running line messages." }, { status: 400 });
    }

    const items: RunningLine[] = [];
    const seenIds = new Set<string>();

    for (let index = 0; index < body.items.length; index += 1) {
      const raw = body.items[index];
      if (typeof raw === "string") {
        const text = raw.trim();
        if (!text) continue;
        if (text.length > 500) {
          return NextResponse.json({ error: "Each message can contain up to 500 characters." }, { status: 400 });
        }
        items.push({
          id: randomUUID(),
          text,
          href: "",
          isActive: true,
          sortOrder: index,
        });
        continue;
      }

      if (!raw || typeof raw !== "object") {
        return NextResponse.json({ error: "Invalid running line message." }, { status: 400 });
      }

      const text = typeof raw.text === "string" ? raw.text.trim() : "";
      const rawHref = typeof raw.href === "string" ? raw.href.trim() : "";
      const href = normalizeHref(rawHref);
      const id = typeof raw.id === "string" && /^[a-z0-9-]{1,80}$/i.test(raw.id)
        ? raw.id
        : randomUUID();

      if (!text || text.length > 500 || !href) {
        return NextResponse.json(
          { error: "Each message needs text (up to 500 characters) and a valid URL. Use /jobs/example for internal pages or paste a domain such as example.com." },
          { status: 400 }
        );
      }
      if (seenIds.has(id)) {
        return NextResponse.json({ error: "Duplicate running line message." }, { status: 400 });
      }
      seenIds.add(id);
      items.push({
        id,
        text,
        href,
        isActive: raw.isActive !== false,
        sortOrder: index,
      });
    }

    const storedValue = `${RUNNING_LINES_PREFIX}${JSON.stringify(items)}`;
    await getPool().query(
      `INSERT INTO site_settings (setting_key, setting_value, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (setting_key)
       DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_at = NOW()`,
      [SETTING_KEY, storedValue]
    );

    return NextResponse.json({ success: true, items: sorted(items) });
  } catch (error) {
    console.error("Running line POST error:", error);
    return NextResponse.json({ error: "Running line save failed" }, { status: 500 });
  }
}
