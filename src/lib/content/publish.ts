import { SITE } from "../groups/seo";
import { submitToIndexNow, type IndexNowResult } from "../seo/indexnow";
import { articlePath, articleRevalidatePaths } from "./paths";
import { DEFAULT_LOCALE, getContentServiceClient, isMissingContentTable } from "./supabase";
import type { ContentArticleRow } from "./types";

/** Next routes pass revalidatePaths; the Netlify function calls /api/revalidate instead. */
export type Revalidator = (paths: string[]) => void | Promise<void>;

export type PublishResult =
  | { ok: true; slug: string; path: string; url: string; indexNow: IndexNowResult; warning?: string }
  | { ok: false; code: "not_configured" | "not_found" | "database"; error: string };

export async function publishArticle(
  slug: string,
  options: { locale?: string; revalidate: Revalidator },
): Promise<PublishResult> {
  const locale = options.locale ?? DEFAULT_LOCALE;
  const client = getContentServiceClient();
  if (!client) return { ok: false, code: "not_configured", error: "SUPABASE_SERVICE_ROLE_KEY is not set." };

  const { data, error } = await client
    .from("rtp_content_articles")
    .select("slug, content_type, topic_slug, published_at")
    .eq("slug", slug)
    .eq("locale", locale)
    .maybeSingle();
  if (error) {
    const hint = isMissingContentTable(error) ? " Run supabase/content.sql first." : "";
    return { ok: false, code: "database", error: `${error.message}.${hint}` };
  }
  if (!data) return { ok: false, code: "not_found", error: `No article "${slug}" (${locale}).` };
  const row = data as Pick<ContentArticleRow, "slug" | "content_type" | "topic_slug" | "published_at">;

  const now = new Date().toISOString();
  const { error: updateError } = await client
    .from("rtp_content_articles")
    .update({ status: "published", published_at: row.published_at ?? now, updated_at: now })
    .eq("slug", slug)
    .eq("locale", locale);
  if (updateError) return { ok: false, code: "database", error: updateError.message };

  await client
    .from("rtp_content_calendar")
    .update({ status: "published", updated_at: now })
    .eq("slug", slug)
    .eq("locale", locale);

  const article = { slug, contentType: row.content_type, topicSlug: row.topic_slug, locale };
  const path = articlePath(article);
  const url = `${SITE}${path}`;
  let warning: string | undefined;
  try {
    await options.revalidate(articleRevalidatePaths(article));
  } catch (revalidateError) {
    warning = `Published, but pages were not revalidated: ${revalidateError instanceof Error ? revalidateError.message : "unknown error"}`;
  }
  // IndexNow is non-throwing (safe error handling inside submitToIndexNow). Await so
  // serverless runtimes finish the ping before freezing; failures never block publish.
  const indexNow = await submitToIndexNow([url]);
  return { ok: true, slug, path, url, indexNow, warning };
}
