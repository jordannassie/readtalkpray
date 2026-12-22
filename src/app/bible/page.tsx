import type { Metadata } from "next";
import Link from "next/link";
import { BibleCta } from "@/components/bible/BibleCta";
import { breadcrumbJsonLd, Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BOOKS, getBook, type BookMeta } from "@/lib/bible/books";
import { publicBibleHref } from "@/lib/bible/chapter";
import { FLAGSHIP_BOOKS, getBookGuide } from "@/lib/bible/guides";
import { jsonLdScript } from "@/lib/blog/seo";
import { publicMetadata, SITE } from "@/lib/groups/seo";

const title = "Read the Bible Online with Study Guides";
const description = "Read all 66 books of the World English Bible free online, with study guides and group questions for John, Genesis, Acts, Romans, and Psalms.";
const crumbs = [{ name: "Bible", path: "/bible" }];

export const metadata: Metadata = publicMetadata({ title, description, path: "/bible" });

const TESTAMENTS = [
  { id: "old-testament", name: "Old Testament", books: BOOKS.filter((book) => book.testament === "old") },
  { id: "new-testament", name: "New Testament", books: BOOKS.filter((book) => book.testament === "new") },
];

export default function BibleHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: title,
        description,
        url: `${SITE}/bible`,
        inLanguage: "en",
        hasPart: BOOKS.map((book) => ({ "@type": "CollectionPage", name: book.name, url: `${SITE}/bible/${book.slug}` })),
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main className="mx-auto max-w-[1080px] px-5 py-10 sm:py-12">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Read the Bible</h1>
        <div className="mt-4 max-w-3xl space-y-4 text-lg leading-8 text-[#334155]">
          <p>
            Read every book of the World English Bible (WEB), a modern English translation in the public domain. It is free to read, copy, and share with your group.
          </p>
          <p>
            New to the Bible? Start with <Link href={publicBibleHref("john", 1)} className="font-semibold text-[#1976F3] hover:underline">John 1</Link>, or read{" "}
            <Link href="/christianity/where-should-i-start-reading-the-bible" className="font-semibold text-[#1976F3] hover:underline">where to start reading</Link>. Go one chapter at a time, ask what it shows you about God, and pray about what you read.
          </p>
        </div>

        <section className="mt-12" aria-labelledby="reading-plans">
          <h2 id="reading-plans" className="text-2xl font-semibold tracking-tight">Bible reading plans</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[#52627a]">
            Prefer a clear daily path? Choose a 7-day, 30-day, 90-day, or one-year plan with checkable progress and direct chapter links.{" "}
            <Link href="/bible/reading-plans" className="font-semibold text-[#1976F3] hover:underline">
              Browse Bible reading plans
            </Link>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="people-of-the-bible">
          <h2 id="people-of-the-bible" className="text-2xl font-semibold tracking-tight">People of the Bible</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[#52627a]">
            Meet 30 major Old and New Testament figures—Moses, David, Mary, Paul, and more—with story, key verses, and Read · Talk · Pray takeaways.{" "}
            <Link href="/bible/people" className="font-semibold text-[#1976F3] hover:underline">
              Browse People of the Bible
            </Link>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="verse-topics">
          <h2 id="verse-topics" className="text-2xl font-semibold tracking-tight">Bible verses by topic</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[#52627a]">
            Looking for verses about anxiety, hope, forgiveness, prayer, or other common searches?{" "}
            <Link href="/bible/verses" className="font-semibold text-[#1976F3] hover:underline">
              Browse Bible verses by topic
            </Link>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="study-guides">
          <h2 id="study-guides" className="text-2xl font-semibold tracking-tight">Study guides</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FLAGSHIP_BOOKS.map((slug) => (
              <li key={slug}>
                <Link href={`/bible/${slug}`} className="flex h-full flex-col rounded-3xl border border-[#d5deea] bg-[#f8fafc] p-6 transition hover:border-[#1976F3]">
                  <h3 className="text-xl font-semibold tracking-tight">{getBook(slug)?.name} study guide</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-7 text-[#52627a]">{getBookGuide(slug)?.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-[#1976F3]">Overview, key verses, and group questions</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {TESTAMENTS.map((testament) => (
          <section key={testament.id} className="mt-12" aria-labelledby={testament.id}>
            <h2 id={testament.id} className="text-2xl font-semibold tracking-tight">{testament.name}</h2>
            <BookGrid books={testament.books} />
          </section>
        ))}

        <BibleCta />
      </main>
      <SiteFooter />
    </div>
  );
}

function BookGrid({ books }: { books: BookMeta[] }) {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
      {books.map((book) => (
        <li key={book.slug}>
          <Link href={`/bible/${book.slug}`} className="block h-full rounded-2xl border border-[#d5deea] px-4 py-3 transition hover:border-[#1976F3] hover:bg-[#f8fafc]">
            <span className="block font-semibold">{book.name}</span>
            <span className="text-sm text-[#52627a]">
              {book.chapterCount} {book.chapterCount === 1 ? "chapter" : "chapters"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
