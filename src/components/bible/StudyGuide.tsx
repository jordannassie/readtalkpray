import Link from "next/link";
import type { BookMeta } from "@/lib/bible/books";
import { publicBibleHref } from "@/lib/bible/chapter";
import { keyVerseHref, type BookGuide } from "@/lib/bible/guides";

const HEADING = "text-2xl font-semibold tracking-tight text-[#142033]";

export function StudyGuide({ book, guide }: { book: BookMeta; guide: BookGuide }) {
  return (
    <div id="study-guide" className="scroll-mt-24">
      <section className="mt-12">
        <h2 className={HEADING}>Overview of {book.name}</h2>
        <div className="mt-4 space-y-4 text-base leading-8 text-[#1c1c1c]">
          {guide.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className={HEADING}>Key themes</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {guide.keyThemes.map((theme) => (
            <li key={theme} className="rounded-full bg-[#e8f1ff] px-4 py-2 text-sm font-medium text-[#1565d8]">{theme}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className={HEADING}>Key verses</h2>
        <ul className="mt-4 space-y-4">
          {guide.keyVerses.map((verse) => (
            <li key={verse.reference} className="rounded-2xl border border-[#d5deea] px-5 py-4">
              <blockquote className="font-serif text-lg leading-8 text-[#1c1c1c]">{verse.text}</blockquote>
              {/* A full page load, because client-side navigation does not apply the :target verse highlight. */}
              <a href={keyVerseHref(book.slug, verse)} className="mt-2 inline-block text-sm font-semibold text-[#1976F3] hover:underline">
                {verse.reference} (WEB)
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className={HEADING}>Outline</h2>
        <ol className="mt-4 space-y-3">
          {guide.outline.map((part) => (
            <li key={part.title} className="rounded-2xl bg-[#f8fafc] px-5 py-4">
              <h3 className="font-semibold text-[#142033]">{part.title}</h3>
              <Link href={publicBibleHref(book.slug, Number.parseInt(part.chapters, 10))} className="text-sm font-semibold text-[#1976F3] hover:underline">
                {part.chapters.includes("–") ? "Chapters" : "Chapter"} {part.chapters}
              </Link>
              <p className="mt-1 text-[15px] leading-7 text-[#334155]">{part.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className={HEADING}>Group discussion: read, talk, pray</h2>
        <ol className="mt-4 space-y-4">
          {guide.discussionQuestions.map((set) => (
            <li key={set.passage} className="rounded-2xl border border-[#d5deea] px-5 py-4">
              <h3 className="font-semibold">
                <Link href={publicBibleHref(book.slug, set.chapter)} className="text-[#1976F3] hover:underline">{set.passage}</Link>
              </h3>
              <dl className="mt-3 space-y-3 text-[15px] leading-7 text-[#1c1c1c]">
                {(["read", "talk", "pray"] as const).map((step) => (
                  <div key={step}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52627a]">{step}</dt>
                    <dd>{set[step]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
