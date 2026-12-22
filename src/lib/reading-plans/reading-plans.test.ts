import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BOOKS } from "../bible/books";
import { READING_PLANS, getReadingPlan, readingPlanPath } from "./plans";

describe("reading plans", () => {
  it("exports exactly five plans with the expected slugs", () => {
    assert.equal(READING_PLANS.length, 5);
    assert.deepEqual(
      READING_PLANS.map((plan) => plan.slug),
      [
        "7-day-who-is-jesus",
        "30-day-gospels",
        "30-day-peace-and-prayer",
        "90-day-new-testament",
        "one-year-whole-bible",
      ],
    );
  });

  it("gives every plan matching day counts and checkable days", () => {
    for (const plan of READING_PLANS) {
      assert.equal(plan.days.length, plan.dayCount);
      assert.equal(plan.days[0].day, 1);
      assert.equal(plan.days.at(-1)?.day, plan.dayCount);
      for (const day of plan.days) {
        assert.ok(day.passages.length > 0, `${plan.slug} day ${day.day} has no passages`);
        for (const passage of day.passages) {
          const book = BOOKS.find((item) => item.slug === passage.bookSlug);
          assert.ok(book, `unknown book ${passage.bookSlug}`);
          assert.ok(passage.chapter >= 1 && passage.chapter <= book.chapterCount);
        }
      }
    }
  });

  it("covers all John chapters in the 7-day plan", () => {
    const plan = getReadingPlan("7-day-who-is-jesus");
    assert.ok(plan);
    const chapters = plan.days.flatMap((day) => day.passages.map((passage) => passage.chapter)).sort((a, b) => a - b);
    assert.deepEqual(chapters, Array.from({ length: 21 }, (_, index) => index + 1));
  });

  it("covers every New Testament chapter in the 90-day plan", () => {
    const plan = getReadingPlan("90-day-new-testament");
    assert.ok(plan);
    const expected = BOOKS.filter((book) => book.testament === "new").flatMap((book) =>
      Array.from({ length: book.chapterCount }, (_, index) => `${book.slug}:${index + 1}`),
    );
    const actual = plan.days.flatMap((day) => day.passages.map((passage) => `${passage.bookSlug}:${passage.chapter}`));
    assert.equal(actual.length, expected.length);
    assert.deepEqual([...actual].sort(), [...expected].sort());
  });

  it("covers every Bible chapter in the one-year plan", () => {
    const plan = getReadingPlan("one-year-whole-bible");
    assert.ok(plan);
    const expected = BOOKS.flatMap((book) => Array.from({ length: book.chapterCount }, (_, index) => `${book.slug}:${index + 1}`));
    const actual = plan.days.flatMap((day) => day.passages.map((passage) => `${passage.bookSlug}:${passage.chapter}`));
    assert.equal(actual.length, expected.length);
    assert.deepEqual([...actual].sort(), [...expected].sort());
  });

  it("builds stable paths", () => {
    assert.equal(readingPlanPath("7-day-who-is-jesus"), "/bible/reading-plans/7-day-who-is-jesus");
  });
});
