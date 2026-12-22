import { getIndexNowKey } from "@/lib/seo/indexnow";

export const dynamic = "force-dynamic";

/** Served at /<INDEXNOW_KEY>.txt by the rewrite in next.config.ts. The key is public by design. */
export function GET() {
  const key = getIndexNowKey();
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
