import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getBook, type BookMeta } from "@/lib/bible/books";
import { chapterLabel, chapterNeighbors, publicBibleHref, type ChapterStop, type WebVerse } from "@/lib/bible/chapter";

export function PublicBibleChapter({ book, chapter, verses }: { book: BookMeta; chapter: number; verses: WebVerse[] | null }) {
  const { prev, next } = chapterNeighbors(book, chapter);
  return (
    <article>
      <header className="mt-8">
        <h1 className="text-4xl font-semibold tracking-tight text-[#142033]">{chapterLabel(book, chapter)}</h1>
        <p className="mt-2 text-sm font-medium text-[#52627a]">World English Bible (WEB), public domain</p>
      </header>

      {verses ? (
        <div className="mt-8 space-y-2 font-serif text-lg leading-8 text-[#1c1c1c] sm:text-xl sm:leading-9">
          {verses.map((verse) => (
            <p key={verse.v} id={`v${verse.v}`} className="scroll-mt-24 rounded-md target:bg-[#e8f1ff]">
              <sup className="mr-1.5 font-sans text-xs font-semibold text-[#667085]">{verse.v}</sup>{" "}
              {verse.t}
            </p>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-[#d5deea] bg-[#f8fafc] px-5 py-4 text-[#52627a]">
          This chapter isn’t available right now. Please try another chapter.
        </p>
      )}

      <nav aria-label="Chapters" className="mt-10 flex items-center justify-between gap-3 border-t border-[#d5deea] pt-5">
        {prev ? <Step stop={prev} rel="prev" /> : <span />}
        {next ? <Step stop={next} rel="next" /> : <span />}
      </nav>
    </article>
  );
}

function Step({ stop, rel }: { stop: ChapterStop; rel: "prev" | "next" }) {
  const book = getBook(stop.slug);
  return (
    <Link
      href={publicBibleHref(stop.slug, stop.chapter)}
      rel={rel}
      className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[#d5deea] px-4 text-sm font-semibold text-[#1976F3] hover:border-[#1976F3]"
    >
      {rel === "prev" ? <ChevronLeft size={18} aria-hidden /> : null}
      {book ? chapterLabel(book, stop.chapter) : stop.label}
      {rel === "next" ? <ChevronRight size={18} aria-hidden /> : null}
    </Link>
  );
}
