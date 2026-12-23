import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getSession } from "@/lib/auth";
import { getPool } from "@/lib/pgClient";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.naukriexpress.space";

type NavigationInput = {
  id: string;
  label: string;
  href: string;
  isActive: boolean;
};

function isSafeHref(value: string): boolean {
  if (!value || value.length > 500 || value.trim() !== value) return false;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  try {
    const manage = new URL(request.url).searchParams.get("manage") === "1";
    if (manage && !(await getSession())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { rows } = await getPool().query(
      `SELECT id, label, href, is_active, sort_order
       FROM public.site_navigation_links
       ${manage ? "" : "WHERE is_active = TRUE"}
       ORDER BY sort_order ASC, created_at ASC, id ASC`
    );

    const items = rows.map((row) => ({
      id: String(row.id),
      label: String(row.label),
      href: String(row.href),
      isActive: row.is_active === true,
      sortOrder: Number(row.sort_order) || 0,
    }));

    return NextResponse.json(
      { items },
      {
        headers: {
          "Cache-Control": manage ? "private, no-store" : "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("Homepage navigation GET error:", error);
    return NextResponse.json({ error: "Navigation links could not be loaded." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!(await getSession())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    if (!Array.isArray(body.items) || body.items.length > 50) {
      return NextResponse.json({ error: "Send up to 50 additional navigation links." }, { status: 400 });
    }

    const items: NavigationInput[] = [];
    const seenIds = new Set<string>();

    for (const raw of body.items) {
      if (!raw || typeof raw !== "object") {
        return NextResponse.json({ error: "Invalid navigation link." }, { status: 400 });
      }

      const label = typeof raw.label === "string" ? raw.label.trim() : "";
      const href = typeof raw.href === "string" ? raw.href.trim() : "";
      const id = typeof raw.id === "string" && /^[0-9a-f-]{36}$/i.test(raw.id)
        ? raw.id
        : randomUUID();

      if (!label || label.length > 60 || !isSafeHref(href)) {
        return NextResponse.json(
          { error: "Each link needs a label (1–60 characters) and a valid internal or HTTP(S) URL." },
          { status: 400 }
        );
      }
      if (seenIds.has(id)) {
        return NextResponse.json({ error: "Duplicate navigation link ID." }, { status: 400 });
      }
      seenIds.add(id);
      items.push({ id, label, href, isActive: raw.isActive !== false });
    }

    const pool = getPool();
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      for (let index = 0; index < items.length; index += 1) {
        const item = items[index];
        await client.query(
          `INSERT INTO public.site_navigation_links
            (id, label, href, is_active, sort_order, created_at, updated_at)
           VALUES ($1::uuid, $2, $3, $4, $5, NOW(), NOW())
           ON CONFLICT (id) DO UPDATE SET
             label = EXCLUDED.label,
             href = EXCLUDED.href,
             is_active = EXCLUDED.is_active,
             sort_order = EXCLUDED.sort_order,
             updated_at = NOW()`,
          [item.id, item.label, item.href, item.isActive, index]
        );
      }

      if (items.length) {
        await client.query(
          "DELETE FROM public.site_navigation_links WHERE NOT (id = ANY($1::uuid[]))",
          [items.map((item) => item.id)]
        );
      } else {
        await client.query("DELETE FROM public.site_navigation_links");
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }

    revalidateTag("homepage-custom-navigation");
    revalidatePath("/");
    return NextResponse.json({ success: true, items });
  } catch (error) {
    console.error("Homepage navigation POST error:", error);
    return NextResponse.json({ error: "Navigation links could not be saved." }, { status: 500 });
  }
}
