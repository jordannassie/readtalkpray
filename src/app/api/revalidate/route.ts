import { NextResponse } from "next/server";
import { articleRevalidatePaths } from "@/lib/content/paths";
import { hasGenerationSecret } from "@/lib/content/secret";
import type { ContentType } from "@/lib/content/types";
import { revalidatePaths } from "@/lib/seo/revalidate";

export async function POST(request: Request) {
  if (!hasGenerationSecret(request)) return NextResponse.json({ ok: false }, { status: 401 });
  let body: { paths?: unknown; slug?: string; contentType?: ContentType; topicSlug?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const paths = (Array.isArray(body.paths) ? body.paths : []).filter(
    (path): path is string => typeof path === "string" && path.startsWith("/") && !path.startsWith("//"),
  );
  if (body.slug) {
    paths.push(...articleRevalidatePaths({ slug: body.slug, contentType: body.contentType ?? "christianity", topicSlug: body.topicSlug }));
  }
  if (!paths.length || paths.length > 100) {
    return NextResponse.json({ ok: false, error: "Send 1 to 100 paths, or a slug." }, { status: 400 });
  }
  revalidatePaths(paths);
  return NextResponse.json({ ok: true, paths });
}
