import { BOOKS, getBook, type BookMeta } from "../bible/books";
import type { ReadingDay, ReadingPassage } from "./types";

export function chapterPassages(book: BookMeta, from: number, to: number): ReadingPassage[] {
  const passages: ReadingPassage[] = [];
  for (let chapter = from; chapter <= to; chapter += 1) {
    passages.push({
      bookSlug: book.slug,
      chapter,
      label: `${book.name} ${chapter}`,
    });
  }
  return passages;
}

/** Flatten selected books into ordered chapter refs. */
export function flattenChapters(books: BookMeta[]): ReadingPassage[] {
  return books.flatMap((book) => chapterPassages(book, 1, book.chapterCount));
}

/**
 * Split an ordered chapter list into `dayCount` days as evenly as possible.
 * Every chapter appears exactly once.
 */
export function distributeChapters(chapters: ReadingPassage[], dayCount: number, titleForDay: (day: number) => string): ReadingDay[] {
  if (dayCount < 1) throw new Error("dayCount must be at least 1");
  if (!chapters.length) throw new Error("chapters must not be empty");

  const total = chapters.length;
  const base = Math.floor(total / dayCount);
  const remainder = total % dayCount;
  const days: ReadingDay[] = [];
  let cursor = 0;

  for (let day = 1; day <= dayCount; day += 1) {
    const size = base + (day <= remainder ? 1 : 0);
    const slice = chapters.slice(cursor, cursor + size);
    cursor += size;
    // Guard against empty trailing days if dayCount > chapters (should not happen for our plans).
    const passages = slice.length ? slice : [chapters[Math.min(cursor, chapters.length - 1)]];
    days.push({
      day,
      title: titleForDay(day),
      passages,
    });
  }

  return days;
}

export function booksBySlugs(slugs: string[]): BookMeta[] {
  return slugs.map((slug) => {
    const book = getBook(slug);
    if (!book) throw new Error(`Unknown book slug: ${slug}`);
    return book;
  });
}

export function allBooks(): BookMeta[] {
  return BOOKS;
}

export function newTestamentBooks(): BookMeta[] {
  return BOOKS.filter((book) => book.testament === "new");
}
