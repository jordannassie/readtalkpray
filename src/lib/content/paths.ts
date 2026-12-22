import type { ContentType } from "./types";

export function articlePath(article: { slug: string; contentType: ContentType }) {
  return article.contentType === "blog" ? `/blog/${article.slug}` : `/christianity/${article.slug}`;
}

export function topicPath(topicSlug: string) {
  return `/christianity/topics/${topicSlug}`;
}

/** Every cached page that lists or renders an article. */
export function articleRevalidatePaths(article: { slug: string; contentType: ContentType; topicSlug?: string | null }) {
  const paths = [articlePath(article), "/sitemap.xml", "/llms.txt", "/llms-full.txt"];
  if (article.contentType === "blog") paths.push("/blog", "/feed.xml");
  else paths.push("/christianity");
  if (article.topicSlug) paths.push(topicPath(article.topicSlug));
  return paths;
}
