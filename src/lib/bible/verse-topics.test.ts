import assert from "node:assert/strict";
import test from "node:test";
import { getBook } from "./books";
import { VERSE_TOPICS, getVerseTopic, verseTopicPath } from "./verse-topics";

const REQUIRED = [
  "anxiety",
  "hope",
  "forgiveness",
  "healing",
  "love",
  "strength",
  "marriage",
  "prayer",
  "salvation",
  "peace",
  "faith",
  "fear",
  "grief",
  "wisdom",
  "guidance",
  "depression",
  "anger",
  "patience",
  "gratitude",
  "trust",
  "family",
  "courage",
  "loneliness",
  "stress",
  "purpose",
  "grace",
  "money",
  "temptation",
  "heaven",
  "jesus",
] as const;

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

test("VERSE_TOPICS includes the original 30 hubs and expands to 200+", () => {
  assert.ok(VERSE_TOPICS.length >= 200, `expected ≥200 topics, got ${VERSE_TOPICS.length}`);
  const slugs = new Set(VERSE_TOPICS.map((topic) => topic.slug));
  for (const slug of REQUIRED) assert.ok(slugs.has(slug), slug);
  assert.equal(getVerseTopic("anxiety")?.title, "Bible Verses About Anxiety");
  assert.equal(verseTopicPath("hope"), "/bible/verses/hope");
  assert.equal(new Set(VERSE_TOPICS.map((t) => t.slug)).size, VERSE_TOPICS.length, "duplicate slugs");
});

test("each topic has curated verses and a 40–60 word answer", () => {
  for (const topic of VERSE_TOPICS) {
    assert.ok(topic.verses.length >= 10 && topic.verses.length <= 15, `${topic.slug}: ${topic.verses.length} verses`);
    const count = words(topic.answerSummary);
    assert.ok(count >= 40 && count <= 60, `${topic.slug}: answerSummary is ${count} words`);
    assert.ok(topic.reflection.read && topic.reflection.talk && topic.reflection.pray);
    assert.ok(topic.faqs.length >= 2);
    for (const ref of topic.verses) {
      const book = getBook(ref.bookSlug);
      assert.ok(book, `${topic.slug}: unknown book ${ref.bookSlug}`);
      assert.ok(ref.chapter >= 1 && ref.chapter <= book!.chapterCount, `${topic.slug}: ${ref.bookSlug} ${ref.chapter}`);
      assert.ok(ref.verse >= 1);
      if (ref.endVerse) assert.ok(ref.endVerse >= ref.verse);
    }
  }
});
