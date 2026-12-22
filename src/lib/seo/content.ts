import * as articlesModule from "@/lib/christianity/articles";
import { ARTICLES, type ArticleSearchItem, type ChristianityArticle } from "@/lib/christianity/articles";
import { getPublishedArticles } from "@/lib/content/store";
import type { ContentArticle } from "@/lib/content/types";
import { getTopicHub } from "./topics";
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

export function articlePath(slug: string, locale: "en" | "es" = "en") {
  return locale === "es" ? `/es/christianity/${slug}` : `/christianity/${slug}`;
}

export function articlesForTopic(hub: TopicHub, articles: SeoArticle[] = liveArticles()) {
  return articles.filter(
    (article) =>
      article.topicSlug === hub.slug || hub.aliases.includes(article.topic) || hub.articles.includes(article.slug),
  );
}

export function seoArticleFromContent(article: ContentArticle): SeoArticle {
  const hub = article.topicSlug ? getTopicHub(article.topicSlug) : undefined;
  return {
    slug: article.slug,
    title: article.title,
    topic: (hub?.name ?? "Christian Living") as ChristianityArticle["topic"],
    topicSlug: (article.topicSlug ?? "christian-living") as ChristianityArticle["topicSlug"],
    keywords: article.keywords,
    intro: article.intro,
    answerSummary: article.answerSummary,
    faq: article.faq,
    references: article.references,
    paragraphs: article.paragraphs,
    sections: article.sections,
    image: article.imageUrl ?? undefined,
    cta: article.cta ?? undefined,
    author: article.author,
    publishedAt: article.publishedAt?.slice(0, 10),
    updatedAt: article.updatedAt?.slice(0, 10),
  };
}

export async function publishedChristianityArticles(locale: "en" | "es" = "en"): Promise<SeoArticle[]> {
  const published = await getPublishedArticles({ locale });
  return published
    .filter((article) => !REDIRECTS.has(article.slug))
    .map(seoArticleFromContent);
}

export function searchIndexFromArticles(articles: SeoArticle[]): ArticleSearchItem[] {
  return articles.map(({ slug, title, topic, topicSlug, intro, keywords }) => ({ slug, title, topic, topicSlug, intro, keywords }));
}
