import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { BibleCta } from "@/components/bible/BibleCta";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { StudyBookWithGroupCta } from "@/components/bible/StudyBookWithGroupCta";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { articlesForBook } from "@/lib/bible/articles-for-book";
import { BOOKS, getBook } from "@/lib/bible/books";
import { bookQuestionsPath, getBookQuestionHub } from "@/lib/bible/book-questions";
import { chapterLabel, publicBibleHref } from "@/lib/bible/chapter";
import { VERSE_TOPICS, getVerseTopic, verseTopicPath } from "@/lib/bible/verse-topics";
import { SITE, publicMetadata } from "@/lib/groups/seo";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

type PageProps = { params: Promise<{ book: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BOOKS.map((book) => ({ book: book.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const book = getBook((await params).book);
  if (!book) return {};
  return publicMetadata({
    title: `Questions About ${book.name} — Bible Study & Q&A | Read Talk Pray`,
    description: `Clear answers to common questions about the book of ${book.name}: author, setting, core message, key verses, and how it points to Jesus—with links for group study.`,
    path: bookQuestionsPath(book.slug),
  });
}

export default async function BibleBookQuestionsPage({ params }: PageProps) {
  const slug = (await params).book;
  const book = getBook(slug);
  const hub = getBookQuestionHub(slug);
  if (!book || !hub) notFound();

  const path = bookQuestionsPath(book.slug);
  const relatedArticles = await articlesForBook(book.slug);
  const relatedTopics = hub.relatedVerseTopicSlugs
    .map((topicSlug) => getVerseTopic(topicSlug))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic));
  const fallbackTopics = relatedTopics.length
    ? relatedTopics
    : VERSE_TOPICS.filter((topic) => topic.slug !== "jesus").slice(0, 4);
  const crumbs = [
    { name: "Bible", path: "/bible" },
    { name: book.name, path: `/bible/${book.slug}` },
    { name: "Questions", path },
  ];

  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: `Questions About ${book.name}`,
      description: hub.coreMessage,
      path,
      items: [
        ...hub.keyChapters.map((chapter) => ({
          name: chapterLabel(book, chapter),
          path: publicBibleHref(book.slug, chapter),
        })),
        ...relatedArticles.map((article) => ({ name: article.title, path: article.href })),
      ],
    }),
    faqPageJsonLd(hub.faqs),
    breadcrumbJsonLd(crumbs),
  );

  const shareUrl = `${SITE}${path}`;
  const shareTitle = `Questions About ${book.name}`;

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={shareTitle}>
        <Breadcrumbs crumbs={crumbs} />
        <p className="mt-6 text-sm font-semibold text-[#1976F3]">
          {book.testament === "old" ? "Old Testament" : "New Testament"} · Q&A
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Questions About {book.name}
        </h1>
        <p className="mt-4 text-lg leading-8 text-[#334155]">{hub.coreMessage}</p>
        <div className="mt-5 lg:hidden">
          <ArticleShareRail url={shareUrl} title={shareTitle} layout="horizontal" />
        </div>

        <section aria-labelledby="overview" className="mt-10">
          <h2 id="overview" className="text-2xl font-semibold tracking-tight">
            Book overview
          </h2>
          <dl className="mt-4 space-y-4 text-base leading-relaxed text-[#334155]">
            <div>
              <dt className="font-semibold text-[#142033]">Author</dt>
              <dd className="mt-1">{hub.author}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#142033]">Setting</dt>
              <dd className="mt-1">{hub.setting}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#142033]">Core message</dt>
              <dd className="mt-1">{hub.coreMessage}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#142033]">How it points to Jesus</dt>
              <dd className="mt-1">{hub.jesusConnection}</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="key-verses" className="mt-10">
          <h2 id="key-verses" className="text-2xl font-semibold tracking-tight">
            Key verses
          </h2>
          <ul className="mt-4 space-y-2">
            {hub.keyVerses.map((verse) => {
              const label =
                verse.endVerse && verse.endVerse !== verse.verse
                  ? `${book.name} ${verse.chapter}:${verse.verse}–${verse.endVerse}`
                  : `${book.name} ${verse.chapter}:${verse.verse}`;
              return (
                <li key={label}>
                  <Link
                    href={`${publicBibleHref(book.slug, verse.chapter)}#v${verse.verse}`}
                    className="font-medium text-[#1976F3] hover:underline"
                  >
                    {verse.reference || label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="faq" className="mt-10">
          <h2 id="faq" className="text-2xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-4 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
            {hub.faqs.map((faq) => (
              <div key={faq.question} className="px-5 py-4">
                <h3 className="text-base font-semibold">{faq.question}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#334155]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="chapters" className="mt-10">
          <h2 id="chapters" className="text-2xl font-semibold tracking-tight">
            Key chapters to read
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {hub.keyChapters.map((chapter) => (
              <li key={chapter}>
                <Link
                  href={publicBibleHref(book.slug, chapter)}
                  className="inline-flex h-11 items-center rounded-full border border-[#d5deea] px-4 text-sm font-semibold hover:border-[#1976F3] hover:text-[#1976F3]"
                >
                  {chapterLabel(book, chapter)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/bible/${book.slug}`}
                className="inline-flex h-11 items-center rounded-full bg-[#e8f1ff] px-4 text-sm font-semibold text-[#1565d8]"
              >
                All {book.chapterCount} chapters
              </Link>
            </li>
          </ul>
        </section>

        {relatedArticles.length ? (
          <section aria-labelledby="related-articles" className="mt-10">
            <h2 id="related-articles" className="text-xl font-semibold tracking-tight">
              Related Christianity Q&A
            </h2>
            <p className="mt-2 text-sm text-[#52627a]">
              Articles that mention {book.name}. This list grows as new answers are published.
            </p>
            <ul className="mt-3 space-y-2">
              {relatedArticles.map((article) => (
                <li key={article.slug}>
                  <Link href={article.href} className="font-medium text-[#1976F3] hover:underline">
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="related-topics" className="mt-10">
          <h2 id="related-topics" className="text-xl font-semibold tracking-tight">
            Related verse topics
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {fallbackTopics.map((topic) => (
              <li key={topic.slug}>
                <Link
                  href={verseTopicPath(topic.slug)}
                  className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]"
                >
                  {topic.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <StudyBookWithGroupCta bookName={book.name} />
        <BibleCta />
        </ArticleShareLayout>
      </main>
      <SiteFooter />
    </div>
  );
}
