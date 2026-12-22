import { getBook } from "@/lib/bible/books";
import { articlePath, publishedChristianityArticles, type SeoArticle } from "@/lib/seo/content";

export type BookArticleLink = {
  slug: string;
  title: string;
  href: string;
};

/** Match published Christianity articles that mention a Bible book by name or slug. */
export function articleMentionsBook(article: SeoArticle, bookSlug: string): boolean {
  const book = getBook(bookSlug);
  if (!book) return false;
  const name = book.name.toLowerCase();
  const short = book.shortName.toLowerCase();
  const slug = book.slug.toLowerCase();
  const haystack = [
    article.title,
    article.intro,
    article.answerSummary ?? "",
    ...(article.keywords ?? []),
    ...(article.references ?? []),
    ...(article.paragraphs ?? []),
    ...(article.sections ?? []).flatMap((section) => [section.heading, ...section.paragraphs]),
  ]
    .join("\n")
    .toLowerCase();

  // Prefer whole-word / reference-style matches to avoid "john" matching "johnson".
  const namePattern = new RegExp(`\\b${escapeRegExp(name)}\\b`, "i");
  const slugPattern = new RegExp(`\\b${escapeRegExp(slug.replace(/-/g, "[- ]?"))}\\b`, "i");
  const shortPattern = short.length >= 3 ? new RegExp(`\\b${escapeRegExp(short)}\\.?\\s*\\d`, "i") : null;

  if (namePattern.test(haystack)) return true;
  if (slugPattern.test(haystack)) return true;
  if (shortPattern?.test(haystack)) return true;
  return false;
}

export async function articlesForBook(bookSlug: string, limit = 12): Promise<BookArticleLink[]> {
  const articles = await publishedChristianityArticles("en");
  return articles
    .filter((article) => articleMentionsBook(article, bookSlug))
    .slice(0, limit)
    .map((article) => ({
      slug: article.slug,
      title: article.title,
      href: articlePath(article.slug),
    }));
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
