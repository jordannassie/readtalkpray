import { NextResponse } from "next/server";
import { parseAgentSearchLimit, parseAgentSearchType, runAgentSearch } from "@/lib/agent-search";
import { SITE } from "@/lib/groups/seo";

export const dynamic = "force-dynamic";

// Never CDN-cache this JSON search: Netlify can key by path only and ignore ?q=,
// which would serve the wrong result set for every agent query.
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
  "Netlify-CDN-Cache-Control": "no-store",
};

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  ...NO_STORE_HEADERS,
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
