import { NextResponse } from "next/server";
import { adminDenied } from "@/lib/content/admin-guard";
import { publishArticle } from "@/lib/content/publish";
import { revalidatePaths } from "@/lib/seo/revalidate";

const STATUS = { not_configured: 503, not_found: 404, database: 500 } as const;

export async function POST(request: Request) {
  const denied = await adminDenied();
  if (denied) return denied;

  let body: { slug?: string; locale?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!body.slug || !/^[a-z0-9-]{1,120}$/.test(body.slug)) {
    return NextResponse.json({ ok: false, error: "A slug is required." }, { status: 400 });
  }

  const result = await publishArticle(body.slug, { locale: body.locale, revalidate: revalidatePaths });
  return NextResponse.json(result, { status: result.ok ? 200 : STATUS[result.code] });
}
