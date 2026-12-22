import { revalidatePath } from "next/cache";
import { articleRevalidatePaths } from "../content/paths";
import type { ContentType } from "../content/types";

/** Only works inside the Next.js server (route handlers and server actions). */
export function revalidatePaths(paths: string[]) {
  for (const path of new Set(paths)) {
    revalidatePath(path);
  }
}

export function revalidateArticle(article: { slug: string; contentType: ContentType; topicSlug?: string | null }) {
  revalidatePaths(articleRevalidatePaths(article));
}
