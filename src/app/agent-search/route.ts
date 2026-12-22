import { NextResponse } from "next/server";
import { parseAgentSearchLimit, parseAgentSearchType, runAgentSearch } from "@/lib/agent-search";
import { SITE } from "@/lib/groups/seo";

export const revalidate = 3600;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const type = parseAgentSearchType(searchParams.get("type"));
  const limit = parseAgentSearchLimit(searchParams.get("limit"));

  const payload = await runAgentSearch(q, type, limit);
  const body = {
    ...payload,
    results: payload.results.map((item) => ({
      ...item,
      url: item.url.startsWith("http") ? item.url : `${SITE}${item.url}`,
    })),
  };

  return NextResponse.json(body, { headers: CORS });
}
