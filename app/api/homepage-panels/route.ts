import { NextResponse } from "next/server";
import { getHomepagePanelData } from "@/lib/homepage-panels";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const payload = await getHomepagePanelData();
    return NextResponse.json(payload, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
    });
  } catch (error) {
    console.error("Homepage panels GET error:", error);
    return NextResponse.json({ error: "Homepage updates could not be loaded" }, { status: 500 });
  }
}
