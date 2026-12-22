import * as articlesModule from "@/lib/christianity/articles";
import { ARTICLES, type ChristianityArticle } from "@/lib/christianity/articles";
import type { TopicHub } from "./topics";

/** Fields that newer article data carries. Every one is optional so older entries still render. */
export type SeoArticle = ChristianityArticle & {
  answerSummary?: string;
  faq?: { question: string; answer: string }[];
  topicSlug?: string;
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
};

export const CONTENT_DATE = "2026-12-22";

type RedirectEntry = { from?: string; source?: string; to?: string; destination?: string };

const lastSegment = (value: string) => value.split("/").filter(Boolean).pop() ?? value;

function readRedirects() {
  // Keep in step with redirects() in next.config.ts.
  const map = new Map<string, string>([["does-god-hear-prayer", "does-god-hear-my-prayers"]]);
  // Read through a plain record so the build does not depend on the export existing.
  const exports: Record<string, unknown> = articlesModule;
  const declared = exports.ARTICLE_REDIRECTS;
  const entries: [string | undefined, string | undefined][] = Array.isArray(declared)
    ? (declared as RedirectEntry[]).map((item) => [item.from ?? item.source, item.to ?? item.destination])
    : Object.entries((declared ?? {}) as Record<string, string>);
  for (const [from, to] of entries) {
    if (from && to) map.set(lastSegment(from), lastSegment(to));
  }
  return map;
}

const REDIRECTS = readRedirects();

export function redirectTarget(slug: string) {
  return REDIRECTS.get(slug);
}

export function liveArticles(): SeoArticle[] {
  const bySlug = new Map((ARTICLES as SeoArticle[]).map((article) => [article.slug, article]));
  return [...bySlug.values()].filter((article) => !REDIRECTS.has(article.slug));
}

export function directAnswer(article: SeoArticle) {
  return article.answerSummary?.trim() || article.intro;
}

export function articleFaqs(article: SeoArticle) {
  return (article.faq ?? []).filter((item) => item.question && item.answer);
}

export function articleLastModified(article: SeoArticle) {
  return article.updatedAt ?? article.publishedAt ?? CONTENT_DATE;
}

export function articlePath(slug: string) {
  return `/christianity/${slug}`;
}

export function articlesForTopic(hub: TopicHub) {
  return liveArticles().filter(
    (article) =>
      article.topicSlug === hub.slug || hub.aliases.includes(article.topic) || hub.articles.includes(article.slug),
  );
}
