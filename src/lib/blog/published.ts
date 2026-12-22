import { getPublishedArticle, getPublishedArticles } from "@/lib/content/store";
import type { ContentArticle } from "@/lib/content/types";
import { countWords, getAllPosts, getPost, renderMarkdown } from "./posts";
import type { BlogPost } from "./types";

function dateOnly(value: string | null | undefined) {
  return (value ?? "").slice(0, 10);
}

export function blogPostFromArticle(article: ContentArticle): BlogPost {
  const body = article.bodyMarkdown ?? "";
  const wordCount = countWords(body);
  return {
    slug: article.slug,
    title: article.title,
    description: article.answerSummary || article.intro,
    date: dateOnly(article.publishedAt) || dateOnly(article.updatedAt) || "2026-12-22",
    dateModified: dateOnly(article.updatedAt) || undefined,
    author: article.author,
    tags: article.keywords,
    category: "Bible Study",
    body,
    html: renderMarkdown(body),
    faqs: article.faq,
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / 230)),
  };
}

/** MDX posts first, then published database posts that are not already on disk. */
export async function listPublishedBlogPosts(): Promise<BlogPost[]> {
  const files = getAllPosts();
  const known = new Set(files.map((post) => post.slug));
  const generated = (await getPublishedArticles({ contentType: "blog" }))
    .filter((article) => article.bodyMarkdown && !known.has(article.slug))
    .map(blogPostFromArticle);
  return [...files, ...generated].sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)));
}

export async function getPublishedBlogPost(slug: string): Promise<BlogPost | null> {
  const file = getPost(slug);
  if (file) return file;
  const article = await getPublishedArticle(slug, { contentType: "blog" });
  if (!article?.bodyMarkdown) return null;
  return blogPostFromArticle(article);
}
