import { getBook } from "./books";
import { publicBibleHref } from "./chapter";
import { loadChapterVerses } from "./load";
import type { VerseRef, VerseTopic } from "./verse-topics";

export type LoadedVerse = { reference: string; text: string; href: string };

function referenceLabel(ref: VerseRef, bookName: string) {
  const name = bookName === "Psalms" ? "Psalm" : bookName;
  if (ref.endVerse && ref.endVerse > ref.verse) return `${name} ${ref.chapter}:${ref.verse}–${ref.endVerse}`;
  return `${name} ${ref.chapter}:${ref.verse}`;
}

/** Loads WEB text for one curated verse reference. Returns null if the chapter file is missing. */
export async function loadVerseText(ref: VerseRef): Promise<LoadedVerse | null> {
  const book = getBook(ref.bookSlug);
  if (!book) return null;
  const verses = await loadChapterVerses(book.order, ref.chapter);
  if (!verses) return null;
  const end = ref.endVerse && ref.endVerse > ref.verse ? ref.endVerse : ref.verse;
  const parts = verses.filter((verse) => verse.v >= ref.verse && verse.v <= end).map((verse) => verse.t.trim());
  if (!parts.length) return null;
  return {
    reference: referenceLabel(ref, book.name),
    text: parts.join(" "),
    href: publicBibleHref(book.slug, ref.chapter),
  };
}

export async function loadTopicVerses(topic: VerseTopic): Promise<LoadedVerse[]> {
  const loaded = await Promise.all(topic.verses.map(loadVerseText));
  return loaded.filter((verse): verse is LoadedVerse => Boolean(verse));
}
