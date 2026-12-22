import assert from "node:assert/strict";
import test from "node:test";
import { BOOKS, getBook } from "./books";
import { bibleHref, chapterLabel, publicBibleHref } from "./chapter";
import { loadChapterVerses } from "./load";

test("public and app chapter links stay separate", () => {
  assert.equal(publicBibleHref("john", 3), "/bible/john/3");
  assert.equal(bibleHref("john", 3), "/app/bible/john/3");
});

test("a single psalm is singular", () => {
  assert.equal(chapterLabel(getBook("psalms")!, 23), "Psalm 23");
  assert.equal(chapterLabel(getBook("john")!, 3), "John 3");
});

test("every chapter of every book loads from public/bible/web", async () => {
  for (const book of BOOKS) {
    for (let chapter = 1; chapter <= book.chapterCount; chapter += 1) {
      const verses = await loadChapterVerses(book.order, chapter);
      assert.ok(verses?.[0]?.t, `${book.name} ${chapter}`);
    }
  }
});

test("missing or invalid chapters return null", async () => {
  assert.equal(await loadChapterVerses(43, 22), null);
  assert.equal(await loadChapterVerses(67, 1), null);
  assert.equal(await loadChapterVerses(43, 0), null);
  assert.equal(await loadChapterVerses(43, 1.5), null);
});
