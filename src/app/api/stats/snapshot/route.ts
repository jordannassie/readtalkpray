import { NextResponse } from "next/server";
import { loadStatsSnapshot } from "@/lib/stats/load";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
  "Netlify-CDN-Cache-Control": "no-store",
};

export async function GET() {
  const snapshot = await loadStatsSnapshot();
  const status = snapshot.ok ? 200 : snapshot.error === "Supabase is not configured." ? 503 : 200;
  return NextResponse.json(snapshot, {
    status,
    headers: NO_STORE_HEADERS,
  });
}
