import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { scriptureHref } from "../christianity/articles";
import { getHelpTopic } from "@/lib/help";
import {
  PRAYER_CATEGORIES,
  PRAYER_GUIDES,
  getPrayerGuide,
  prayerPath,
  prayerGuideNarratable,
} from "./index";

const EXPECTED_SLUGS = [
  "morning-prayer",
  "bedtime-prayer",
  "short-daily-prayer",
  "the-lords-prayer",
  "prayer-before-eating",
  "prayer-for-healing",
  "prayer-for-anxiety",
  "prayer-for-peace",
  "prayer-for-strength",
  "prayer-for-protection",
  "prayer-for-grief",
  "prayer-for-family",
  "prayer-for-marriage",
  "prayer-for-children",
  "prayer-for-a-friend",
  "prayer-for-forgiveness",
  "prayer-for-guidance",
  "prayer-for-finances",
  "prayer-for-work",
  "prayer-for-salvation",
];

describe("prayer guides", () => {
  it("includes 20 guides across 4 categories", () => {
    assert.equal(PRAYER_CATEGORIES.length, 4);
    assert.equal(PRAYER_GUIDES.length, 20);
    assert.deepEqual(
      PRAYER_GUIDES.map((guide) => guide.slug),
      EXPECTED_SLUGS,
    );
  });

  it("resolves helpers, related links, scripture hrefs, and help topics", () => {
    const morning = getPrayerGuide("morning-prayer");
    assert.ok(morning);
    assert.equal(prayerPath(morning.slug), "/prayers/morning-prayer");

    for (const guide of PRAYER_GUIDES) {
      assert.ok(guide.verses.length >= 4, guide.slug);
      assert.equal(guide.faqs.length, 3, guide.slug);
      for (const verse of guide.verses) {
        assert.ok(scriptureHref(verse.reference), `missing href for ${verse.reference} (${guide.slug})`);
      }
      for (const related of guide.relatedSlugs) {
        assert.ok(getPrayerGuide(related), `${guide.slug} -> ${related}`);
      }
      if (guide.helpSlug) {
        assert.ok(getHelpTopic(guide.helpSlug), `${guide.slug} helpSlug ${guide.helpSlug}`);
      }
    }

    const narration = prayerGuideNarratable(morning);
    assert.match(narration.title, /Morning Prayer/);
    assert.ok((narration.sections?.length ?? 0) >= 3);
    assert.equal(narration.answerSummary, morning.shortPrayer);
  });
});
