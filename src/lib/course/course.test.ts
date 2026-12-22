import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { scriptureHref } from "../christianity/articles";
import {
  COURSE_LESSONS,
  courseLessonNarratable,
  courseLessonPath,
  getAdjacentLessons,
  getCourseLesson,
} from "./index";

describe("course lessons", () => {
  it("includes exactly 12 lessons in order", () => {
    assert.equal(COURSE_LESSONS.length, 12);
    COURSE_LESSONS.forEach((lesson, index) => {
      assert.equal(lesson.number, index + 1);
      assert.ok(lesson.slug.length > 0);
      assert.ok(lesson.teaching.length >= 4);
      assert.ok(lesson.talkQuestions.length >= 3);
      assert.ok(lesson.faqs.length >= 2);
      assert.ok(lesson.scriptures.length >= 3);
    });
  });

  it("resolves helpers and scripture links", () => {
    const first = getCourseLesson("who-is-jesus-christ");
    assert.ok(first);
    assert.equal(courseLessonPath(first.slug), "/bible-study/course/who-is-jesus-christ");
    const { prev, next } = getAdjacentLessons(first.slug);
    assert.equal(prev, undefined);
    assert.equal(next?.slug, "why-trust-the-bible");
    for (const lesson of COURSE_LESSONS) {
      for (const item of lesson.scriptures) {
        assert.ok(scriptureHref(item.reference), `missing href for ${item.reference}`);
      }
    }
    const narration = courseLessonNarratable(first);
    assert.match(narration.title, /Who Is Jesus Christ/);
    assert.ok((narration.sections?.length ?? 0) >= 3);
  });
});
