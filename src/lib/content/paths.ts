import { DEFAULT_LOCALE } from "./supabase";
import type { ContentType } from "./types";

const localePrefix = (locale?: string | null) => (locale && locale !== DEFAULT_LOCALE ? `/${locale}` : "");

export function articlePath(article: { slug: string; contentType: ContentType; locale?: string | null }) {
  if (article.contentType === "blog") return `/blog/${article.slug}`;
  return `${localePrefix(article.locale)}/christianity/${article.slug}`;
}

export function topicPath(topicSlug: string, locale?: string | null) {
  return `${localePrefix(locale)}/christianity/topics/${topicSlug}`;
}

export function christianityHubPath(locale?: string | null) {
  return `${localePrefix(locale)}/christianity`;
}

/** Every cached page that lists or renders an article. */
export function articleRevalidatePaths(article: {
  slug: string;
  contentType: ContentType;
  topicSlug?: string | null;
  locale?: string | null;
}) {
  const locale = article.locale ?? DEFAULT_LOCALE;
  const paths = [articlePath(article), "/sitemap.xml", "/llms.txt", "/llms-full.txt"];
  if (article.contentType === "blog") paths.push("/christianity", "/feed.xml");
  else {
    paths.push(christianityHubPath(locale));
    if (locale !== DEFAULT_LOCALE) paths.push("/christianity");
  }
  if (article.topicSlug) {
    paths.push(topicPath(article.topicSlug, locale));
    if (locale !== DEFAULT_LOCALE) paths.push(topicPath(article.topicSlug));
  }
  return paths;
}
