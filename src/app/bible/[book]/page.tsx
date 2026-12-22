import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BibleCta } from "@/components/bible/BibleCta";
import { breadcrumbJsonLd, Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { StudyGuide } from "@/components/bible/StudyGuide";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BOOKS, getBook, type BookMeta } from "@/lib/bible/books";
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
  const chapters = Array.from({ length: book.chapterCount }, (_, index) => index + 1);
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
        hasPart: chapters.map((chapter) => ({ "@type": "WebPage", name: chapterLabel(book, chapter), url: `${SITE}${publicBibleHref(book.slug, chapter)}` })),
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
            <a href="#study-guide" className="mt-4 inline-flex h-11 items-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white">
              Go to the study guide
            </a>
          </>
        ) : null}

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

        {guide ? <StudyGuide book={book} guide={guide} /> : null}
        <BibleCta />
      </main>
      <SiteFooter />
    </div>
  );
}
