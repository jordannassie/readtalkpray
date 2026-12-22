import assert from "node:assert/strict";
import test from "node:test";
import { BOOKS, getBook } from "./books";
import { BOOK_QUESTION_HUBS, bookQuestionsPath, getBookQuestionHub } from "./book-questions";
import { loadChapterVerses } from "./load";
import { getVerseTopic } from "./verse-topics";

const sentences = (text: string) =>
  text
    .replace(/[”"']+(?=\s|$)/g, "")
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean).length;

test("BOOK_QUESTION_HUBS covers all 66 books", () => {
  assert.equal(BOOK_QUESTION_HUBS.length, 66);
  assert.deepEqual(
    BOOK_QUESTION_HUBS.map((hub) => hub.slug),
    BOOKS.map((book) => book.slug),
  );
  for (const book of BOOKS) {
    assert.equal(getBookQuestionHub(book.slug)?.slug, book.slug, book.slug);
  }
  assert.equal(bookQuestionsPath("john"), "/bible/john/questions");
  assert.equal(getBookQuestionHub("romans")?.slug, "romans");
  assert.equal(getBookQuestionHub("JOHN")?.slug, "john");
  assert.equal(getBookQuestionHub("not-a-book"), undefined);
});

test("each book Q&A hub has overview fields, FAQs, and valid chapters", async () => {
  for (const hub of BOOK_QUESTION_HUBS) {
    const book = getBook(hub.slug);
    assert.ok(book, hub.slug);
    assert.ok(hub.author.trim(), `${hub.slug}: author`);
    assert.ok(hub.setting.trim(), `${hub.slug}: setting`);
    assert.ok(hub.coreMessage.trim(), `${hub.slug}: coreMessage`);
    assert.ok(hub.jesusConnection.trim(), `${hub.slug}: jesusConnection`);
    assert.ok(hub.faqs.length >= 4 && hub.faqs.length <= 6, `${hub.slug}: ${hub.faqs.length} faqs`);
    assert.ok(hub.keyVerses.length >= 3 && hub.keyVerses.length <= 5, `${hub.slug}: keyVerses`);
    assert.ok(
      hub.relatedVerseTopicSlugs.length >= 2 && hub.relatedVerseTopicSlugs.length <= 4,
      `${hub.slug}: topics`,
    );
    for (const topic of hub.relatedVerseTopicSlugs) {
      assert.ok(getVerseTopic(topic), `${hub.slug}: unknown topic ${topic}`);
    }

    const minChapters = Math.min(3, book!.chapterCount);
    const maxChapters = Math.min(6, book!.chapterCount);
    assert.ok(
      hub.keyChapters.length >= minChapters && hub.keyChapters.length <= maxChapters,
      `${hub.slug}: keyChapters`,
    );
    assert.equal(new Set(hub.keyChapters).size, hub.keyChapters.length, `${hub.slug}: duplicate keyChapters`);
    for (const chapter of hub.keyChapters) {
      assert.ok(chapter >= 1 && chapter <= book!.chapterCount, `${hub.slug} chapter ${chapter}`);
    }

    for (const verse of hub.keyVerses) {
      assert.ok(verse.chapter >= 1 && verse.chapter <= book!.chapterCount, `${hub.slug} verse chapter`);
      assert.ok(verse.verse >= 1, `${hub.slug} ${verse.reference}`);
      const loaded = await loadChapterVerses(book!.order, verse.chapter);
      assert.ok(loaded, `${hub.slug} missing chapter ${verse.chapter}`);
      assert.ok(verse.verse <= loaded!.length, `${hub.slug} ${verse.reference}`);
      if (verse.endVerse) {
        assert.ok(verse.endVerse >= verse.verse, `${hub.slug} ${verse.reference} endVerse`);
        assert.ok(verse.endVerse <= loaded!.length, `${hub.slug} ${verse.reference} endVerse`);
      }
    }

    for (const faq of hub.faqs) {
      assert.ok(faq.question.trim(), `${hub.slug}: empty question`);
      assert.ok(faq.answer.trim(), `${hub.slug}: empty answer`);
      const count = sentences(faq.answer);
      assert.ok(count >= 2 && count <= 4, `${hub.slug}: "${faq.question}" has ${count} sentences`);
    }
  }
});
