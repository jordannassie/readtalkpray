import { getAllPosts } from "../blog/posts";
import type { BlogPost } from "../blog/types";
import { ARTICLES, FEATURED, type ChristianityArticle } from "../christianity/articles";
import { ES_ARTICLES, ES_FEATURED } from "../christianity/es-articles";
import { DEFAULT_AUTHOR } from "../christianity/types";
import { DEFAULT_LOCALE, getPublishedArticleFromDb, listPublishedArticlesFromDb, listTopicsFromDb } from "./supabase";
import { TOPIC_PILLARS, ctaForTopic, topicSlugForBlogCategory, type TopicPillar } from "./topics";
import type { ContentArticle, ContentArticleRow, ContentType } from "./types";

// Server only: blog posts are read from disk.

export type ArticleQuery = {
  locale?: string;
  /** Defaults to "christianity" so /christianity pages never pick up blog posts by accident. */
  contentType?: ContentType | "all";
};

export function fromChristianitySeed(article: ChristianityArticle, locale = DEFAULT_LOCALE): ContentArticle {
  const featuredImage =
    locale === "es"
      ? ES_FEATURED.find((card) => card.slug === article.slug)?.image
      : FEATURED.find((card) => card.slug === article.slug)?.image;
  return {
    slug: article.slug,
    title: article.title,
    contentType: "christianity",
    topicSlug: article.topicSlug,
    keywords: article.keywords,
    answerSummary: article.answerSummary,
    intro: article.intro,
    bodyMarkdown: null,
    sections: article.sections ?? [],
    paragraphs: article.paragraphs,
    references: article.references,
    faq: article.faq,
    cta: article.cta ?? null,
    author: article.author ?? DEFAULT_AUTHOR,
    imageUrl: article.image ?? featuredImage ?? null,
    publishedAt: article.publishedAt ?? null,
    updatedAt: article.updatedAt ?? null,
    locale,
    source: "seed",
  };
}

export function fromBlogPost(post: BlogPost): ContentArticle {
  return {
    slug: post.slug,
    title: post.title,
    contentType: "blog",
    topicSlug: topicSlugForBlogCategory(post.category),
    keywords: post.tags,
    answerSummary: post.description,
    intro: post.description,
    bodyMarkdown: post.body,
    sections: [],
    paragraphs: [],
    references: [],
    faq: post.faqs,
    cta: null,
    author: post.author,
    imageUrl: null,
    publishedAt: post.date,
    updatedAt: post.dateModified ?? post.date,
    locale: DEFAULT_LOCALE,
    source: "mdx",
  };
}

export function fromRow(row: ContentArticleRow, fallback?: ContentArticle): ContentArticle {
  return {
    slug: row.slug,
    title: row.title,
    contentType: row.content_type,
    topicSlug: row.topic_slug ?? fallback?.topicSlug ?? null,
    keywords: row.keywords ?? [],
    answerSummary: row.answer_summary ?? row.intro ?? "",
    intro: row.intro ?? row.answer_summary ?? "",
    bodyMarkdown: row.body_markdown,
    sections: row.sections ?? [],
    paragraphs: [],
    references: row.references ?? [],
    faq: row.faq ?? [],
    cta: row.cta ?? fallback?.cta ?? ctaForTopic(row.topic_slug),
    author: row.author ?? "Read Talk Pray",
    imageUrl: row.image_url ?? fallback?.imageUrl ?? null,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
    locale: row.locale,
    source: row.source,
  };
}

/** Seed order is kept. A database row with the same slug and locale replaces the seed; new rows follow. */
export function mergeArticles(seed: ContentArticle[], rows: ContentArticleRow[]): ContentArticle[] {
  const key = (slug: string, locale: string) => `${locale}:${slug}`;
  const merged = new Map(seed.map((article) => [key(article.slug, article.locale), article]));
  for (const row of rows) {
    const id = key(row.slug, row.locale);
    merged.set(id, fromRow(row, merged.get(id)));
  }
  return [...merged.values()];
}

export function getSeedArticles(locale = DEFAULT_LOCALE): ContentArticle[] {
  if (locale === "es") return ES_ARTICLES.map((article) => fromChristianitySeed(article, "es"));
  if (locale !== DEFAULT_LOCALE) return [];
  return [...ARTICLES.map((article) => fromChristianitySeed(article)), ...getAllPosts().map(fromBlogPost)];
}

export async function getPublishedArticles(query: ArticleQuery = {}): Promise<ContentArticle[]> {
  const { locale = DEFAULT_LOCALE, contentType = "christianity" } = query;
  const merged = mergeArticles(getSeedArticles(locale), await listPublishedArticlesFromDb(locale));
  return contentType === "all" ? merged : merged.filter((article) => article.contentType === contentType);
}

export async function getPublishedArticle(slug: string, query: ArticleQuery = {}): Promise<ContentArticle | null> {
  const { locale = DEFAULT_LOCALE, contentType = "christianity" } = query;
  const matches = (article: ContentArticle) => article.slug === slug && (contentType === "all" || article.contentType === contentType);
  const seed = getSeedArticles(locale).find(matches);
  const row = await getPublishedArticleFromDb(slug, locale);
  if (row) {
    const fromDb = fromRow(row, seed);
    if (matches(fromDb)) return fromDb;
  }
  return seed ?? null;
}

export async function getTopicArticles(topicSlug: string, query: ArticleQuery = {}): Promise<ContentArticle[]> {
  const articles = await getPublishedArticles(query);
  return articles.filter((article) => article.topicSlug === topicSlug);
}

/** The 12 pillars, with names and descriptions overridden by rtp_content_topics when present. */
export async function getTopics(locale = DEFAULT_LOCALE): Promise<TopicPillar[]> {
  const rows = new Map((await listTopicsFromDb(locale)).map((row) => [row.slug, row]));
  return TOPIC_PILLARS.map((pillar) => {
    const row = rows.get(pillar.slug);
    return row ? { ...pillar, name: row.name, description: row.description ?? pillar.description } : pillar;
  });
}
