import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BibleCta } from "@/components/bible/BibleCta";
import { breadcrumbJsonLd, Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { StudyGuide } from "@/components/bible/StudyGuide";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { articlesForBook } from "@/lib/bible/articles-for-book";
import { BOOKS, getBook, type BookMeta } from "@/lib/bible/books";
import { bookQuestionsPath } from "@/lib/bible/book-questions";
import { chapterLabel, publicBibleHref } from "@/lib/bible/chapter";
import { getBookGuide } from "@/lib/bible/guides";
import { jsonLdScript } from "@/lib/blog/seo";
import { publicMetadata, SITE } from "@/lib/groups/seo";

type PageProps = { params: Promise<{ book: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BOOKS.map((book) => ({ book: book.slug }));
}

function chapterCountText(book: BookMeta) {
  return `${book.chapterCount} ${book.chapterCount === 1 ? "chapter" : "chapters"}`;
}

function testamentName(book: BookMeta) {
  return book.testament === "old" ? "Old Testament" : "New Testament";
}

function bookSeo(book: BookMeta) {
  if (getBookGuide(book.slug)) {
    return {
      title: `${book.name} Study Guide and Chapters (WEB)`,
      description: `Study ${book.name}: overview, key themes, key verses, outline, and group discussion questions, with all ${chapterCountText(book)} in the World English Bible.`,
    };
  }
  return {
    title: `${book.name}: Read Online (World English Bible)`,
    description: `Read the book of ${book.name} from the ${testamentName(book)} free online in the World English Bible (WEB). ${chapterCountText(book)} to read, talk about, and pray through.`,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const book = getBook((await params).book);
  if (!book) return {};
  return publicMetadata({ ...bookSeo(book), path: `/bible/${book.slug}` });
}

export default async function BibleBookPage({ params }: PageProps) {
  const book = getBook((await params).book);
  if (!book) notFound();
  const guide = getBookGuide(book.slug);
  const relatedArticles = await articlesForBook(book.slug, 6);
  const chapters = Array.from({ length: book.chapterCount }, (_, index) => index + 1);
  const questionsPath = bookQuestionsPath(book.slug);
  const url = `${SITE}/bible/${book.slug}`;
  const crumbs = [
    { name: "Bible", path: "/bible" },
    { name: book.name, path: `/bible/${book.slug}` },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: bookSeo(book).title,
        description: bookSeo(book).description,
        url,
        inLanguage: "en",
        isPartOf: { "@type": "CollectionPage", name: "Bible", url: `${SITE}/bible` },
        hasPart: [
          { "@type": "WebPage", name: `Questions About ${book.name}`, url: `${SITE}${questionsPath}` },
          ...chapters.map((chapter) => ({
            "@type": "WebPage",
            name: chapterLabel(book, chapter),
            url: `${SITE}${publicBibleHref(book.slug, chapter)}`,
          })),
        ],
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12">
        <Breadcrumbs crumbs={crumbs} />
        <p className="mt-6 text-sm font-semibold text-[#1976F3]">{testamentName(book)}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{book.name}</h1>
        <p className="mt-2 text-base text-[#52627a]">
          {chapterCountText(book)} · World English Bible (WEB)
        </p>
        {guide ? (
          <>
            <p className="mt-4 text-lg leading-8 text-[#334155]">{guide.summary}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a href="#study-guide" className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white">
                Go to the study guide
              </a>
              <Link
                href={questionsPath}
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
              >
                Questions about {book.name}
              </Link>
            </div>
          </>
        ) : (
          <Link
            href={questionsPath}
            className="mt-4 inline-flex h-11 items-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
          >
            Questions about {book.name}
          </Link>
        )}

        <section className="mt-10" aria-labelledby="chapters">
          <h2 id="chapters" className="text-2xl font-semibold tracking-tight">Chapters</h2>
          <ul className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10">
            {chapters.map((chapter) => (
              <li key={chapter}>
                <Link
                  href={publicBibleHref(book.slug, chapter)}
                  aria-label={chapterLabel(book, chapter)}
                  className="flex h-11 items-center justify-center rounded-xl border border-[#d5deea] text-sm font-semibold text-[#142033] hover:border-[#1976F3] hover:text-[#1976F3]"
                >
                  {chapter}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6" aria-labelledby="qa-hub">
          <h2 id="qa-hub" className="text-xl font-semibold tracking-tight">
            Study questions &amp; answers
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#334155]">
            Get a clear overview of {book.name}, high-search FAQs, key chapters, and links for group study.
          </p>
          <Link href={questionsPath} className="mt-4 inline-flex font-semibold text-[#1976F3] hover:underline">
            Questions About {book.name} →
          </Link>
        </section>

        {relatedArticles.length ? (
          <section className="mt-10" aria-labelledby="related-qa">
            <h2 id="related-qa" className="text-xl font-semibold tracking-tight">
              Related Christianity Q&amp;A
            </h2>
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

        {guide ? <StudyGuide book={book} guide={guide} /> : null}
        <BibleCta />
      </main>
      <SiteFooter />
    </div>
  );
}
