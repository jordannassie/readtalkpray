import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BibleCta } from "@/components/bible/BibleCta";
import { breadcrumbJsonLd, Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { PublicBibleChapter } from "@/components/bible/PublicBibleChapter";
import { StartBibleStudyBanner } from "@/components/bible-study/StartBibleStudyBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BOOKS, getBook } from "@/lib/bible/books";
import { chapterLabel, publicBibleHref, type WebVerse } from "@/lib/bible/chapter";
import { getBookGuide } from "@/lib/bible/guides";
import { loadChapterVerses } from "@/lib/bible/load";
import { jsonLdScript } from "@/lib/blog/seo";
import { publicMetadata, SITE } from "@/lib/groups/seo";

type PageProps = { params: Promise<{ book: string; chapter: string }> };

// Every chapter is prerendered, so anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BOOKS.flatMap((book) => Array.from({ length: book.chapterCount }, (_, index) => ({ book: book.slug, chapter: String(index + 1) })));
}

async function resolve(params: PageProps["params"]) {
  const { book: slug, chapter: raw } = await params;
  const book = getBook(slug);
  const chapter = Number(raw);
  if (!book || !Number.isInteger(chapter) || chapter < 1 || chapter > book.chapterCount) return null;
  return { book, chapter, label: chapterLabel(book, chapter), path: publicBibleHref(book.slug, chapter) };
}

function describe(label: string, verses: WebVerse[] | null) {
  const intro = `Read ${label} (World English Bible)`;
  if (!verses) return `${intro} free online.`;
  const text = `${intro}: ${verses.slice(0, 4).map((verse) => verse.t).join(" ")}`;
  if (text.length <= 160) return text;
  return `${text.slice(0, text.lastIndexOf(" ", 157))}…`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) return {};
  const verses = await loadChapterVerses(page.book.order, page.chapter);
  return {
    ...publicMetadata({ title: `${page.label} (World English Bible)`, description: describe(page.label, verses), path: page.path }),
    ...(verses ? {} : { robots: { index: false } }),
  };
}

export default async function PublicBibleChapterPage({ params }: PageProps) {
  const page = await resolve(params);
  if (!page) notFound();
  const { book, chapter, label, path } = page;
  const verses = await loadChapterVerses(book.order, chapter);
  const bookUrl = `${SITE}/bible/${book.slug}`;
  const crumbs = [
    { name: "Bible", path: "/bible" },
    { name: book.name, path: `/bible/${book.slug}` },
    { name: label, path },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: `${label} (World English Bible)`,
        description: describe(label, verses),
        url: `${SITE}${path}`,
        inLanguage: "en",
        isPartOf: { "@type": "CollectionPage", name: book.name, url: bookUrl },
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
        <PublicBibleChapter book={book} chapter={chapter} verses={verses} />
        <p className="mt-6 text-center text-sm">
          <Link href={`/bible/${book.slug}`} className="font-semibold text-[#1976F3] hover:underline">
            {getBookGuide(book.slug) ? `${book.name} study guide and all chapters` : `All chapters of ${book.name}`}
          </Link>
        </p>
        <StartBibleStudyBanner source="bible_chapter" />
        <BibleCta />
      </main>
      <SiteFooter />
    </div>
  );
}
