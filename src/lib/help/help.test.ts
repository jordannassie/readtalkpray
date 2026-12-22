import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { scriptureHref } from "../christianity/articles";
import {
  HELP_CATEGORIES,
  HELP_TOPICS,
  getHelpTopic,
  helpTopicNarratable,
  helpTopicPath,
} from "./index";

describe("help topics", () => {
  it("includes 20 topics across 4 categories", () => {
    assert.equal(HELP_CATEGORIES.length, 4);
    assert.equal(HELP_TOPICS.length, 20);
    const crisis = HELP_TOPICS.filter((topic) => topic.crisisNote).map((topic) => topic.slug).sort();
    assert.deepEqual(crisis, ["addiction", "depression", "trauma-and-recovery"]);
  });

  it("resolves helpers, related links, and scripture hrefs", () => {
    const anxiety = getHelpTopic("anxiety");
    assert.ok(anxiety);
    assert.equal(helpTopicPath(anxiety.slug), "/help/anxiety");
    for (const topic of HELP_TOPICS) {
      assert.ok(topic.verses.length >= 5, topic.slug);
      assert.ok(topic.faqs.length >= 3, topic.slug);
      for (const verse of topic.verses) {
        assert.ok(scriptureHref(verse.reference), `missing href for ${verse.reference} (${topic.slug})`);
      }
      for (const related of topic.relatedSlugs) {
        assert.ok(getHelpTopic(related), `${topic.slug} -> ${related}`);
      }
    }
    const narration = helpTopicNarratable(anxiety);
    assert.match(narration.title, /Anxiety/);
    assert.ok((narration.sections?.length ?? 0) >= 3);
  });
});
