import assert from "node:assert/strict";
import test from "node:test";
import { getBook } from "./books";
import { FLAGSHIP_BOOKS, getBookGuide, keyVerseHref } from "./guides";
import { loadChapterVerses } from "./load";

test("getBookGuide returns flagship guides only", () => {
  for (const slug of FLAGSHIP_BOOKS) assert.equal(getBookGuide(slug)?.slug, slug);
  assert.equal(getBookGuide("leviticus"), undefined);
  assert.equal(getBookGuide("toString"), undefined);
});

test("key verses quote the World English Bible exactly and link to the verse", async () => {
  for (const slug of FLAGSHIP_BOOKS) {
    const book = getBook(slug)!;
    for (const key of getBookGuide(slug)!.keyVerses) {
      const verses = await loadChapterVerses(book.order, key.chapter);
      const text = verses
        ?.filter((verse) => verse.v >= key.verse && verse.v <= (key.verseEnd ?? key.verse))
        .map((verse) => verse.t)
        .join(" ");
      assert.ok(text?.includes(key.text), key.reference);
      assert.equal(keyVerseHref(slug, key), `/bible/${slug}/${key.chapter}#v${key.verse}`);
    }
  }
});

test("outlines cover every chapter once, and discussions point at real chapters", () => {
  for (const slug of FLAGSHIP_BOOKS) {
    const book = getBook(slug)!;
    const guide = getBookGuide(slug)!;
    let next = 1;
    for (const part of guide.outline) {
      const [from, to = from] = part.chapters.split("–").map(Number);
      assert.equal(from, next, `${slug}: ${part.title}`);
      next = to + 1;
    }
    assert.equal(next, book.chapterCount + 1, slug);
    for (const set of guide.discussionQuestions) assert.ok(set.chapter >= 1 && set.chapter <= book.chapterCount, set.passage);
  }
});
