import { NextResponse } from "next/server";
import { adminDenied } from "@/lib/content/admin-guard";
import { articlePath } from "@/lib/content/paths";
import { hasGenerationSecret } from "@/lib/content/secret";
import { getPublishedArticles } from "@/lib/content/store";
import { SITE } from "@/lib/groups/seo";
import { getIndexNowKey, submitToIndexNow } from "@/lib/seo/indexnow";

export async function GET() {
  const key = getIndexNowKey();
  return NextResponse.json({ ok: true, configured: Boolean(key), keyLocation: key ? `${SITE}/${key}.txt` : null });
}

/** Body { urls?: string[] }. Without urls, every published article is submitted. */
export async function POST(request: Request) {
  if (!hasGenerationSecret(request)) {
    const denied = await adminDenied();
    if (denied) return denied;
  }
  let body: { urls?: unknown } = {};
  try {
    const raw = await request.text();
    if (raw) body = JSON.parse(raw) as { urls?: unknown };
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const urls = Array.isArray(body.urls)
    ? body.urls.filter((url): url is string => typeof url === "string" && URL.canParse(url, SITE))
    : (await getPublishedArticles({ contentType: "all" })).map(articlePath);
  const result = await submitToIndexNow(urls);
  return NextResponse.json({ ok: result.submitted, ...result }, { status: result.submitted ? 200 : getIndexNowKey() ? 502 : 503 });
}
