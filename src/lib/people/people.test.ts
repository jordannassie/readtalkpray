import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { scriptureHref } from "../christianity/articles";
import { BIBLE_PEOPLE, getBiblePerson, peoplePath, biblePersonNarratable, TESTAMENT_GROUPS } from "./index";

const OLD_SLUGS = [
  "adam-and-eve",
  "noah",
  "abraham",
  "sarah",
  "joseph",
  "moses",
  "joshua",
  "ruth",
  "samuel",
  "david",
  "solomon",
  "elijah",
  "esther",
  "job",
  "daniel",
];

const NEW_SLUGS = [
  "jesus-christ",
  "mary-mother-of-jesus",
  "john-the-baptist",
  "peter",
  "john-the-apostle",
  "andrew",
  "thomas",
  "mary-magdalene",
  "martha-and-mary",
  "paul",
  "barnabas",
  "timothy",
  "stephen",
  "luke",
  "pontius-pilate",
];

describe("bible people", () => {
  it("includes 30 people, 15 old and 15 new", () => {
    assert.equal(TESTAMENT_GROUPS.length, 2);
    assert.equal(BIBLE_PEOPLE.length, 30);
    assert.equal(BIBLE_PEOPLE.filter((person) => person.testament === "old").length, 15);
    assert.equal(BIBLE_PEOPLE.filter((person) => person.testament === "new").length, 15);
  });

  it("uses the exact slug lists", () => {
    assert.deepEqual(
      BIBLE_PEOPLE.filter((person) => person.testament === "old").map((person) => person.slug),
      OLD_SLUGS,
    );
    assert.deepEqual(
      BIBLE_PEOPLE.filter((person) => person.testament === "new").map((person) => person.slug),
      NEW_SLUGS,
    );
    assert.deepEqual(
      BIBLE_PEOPLE.map((person) => person.slug),
      [...OLD_SLUGS, ...NEW_SLUGS],
    );
  });

  it("resolves helpers, related links, and scripture hrefs", () => {
    const david = getBiblePerson("david");
    assert.ok(david);
    assert.equal(peoplePath(david.slug), "/bible/people/david");
    for (const person of BIBLE_PEOPLE) {
      assert.ok(person.keyVerses.length >= 3, person.slug);
      assert.ok(person.faqs.length >= 3, person.slug);
      assert.ok(person.story.length >= 2, person.slug);
      for (const verse of person.keyVerses) {
        assert.ok(scriptureHref(verse.reference), `missing href for ${verse.reference} (${person.slug})`);
      }
      for (const related of person.relatedSlugs) {
        assert.ok(getBiblePerson(related), `${person.slug} -> ${related}`);
        assert.notEqual(related, person.slug);
      }
    }
    const narration = biblePersonNarratable(david);
    assert.match(narration.title, /David/);
    assert.ok((narration.sections?.length ?? 0) >= 3);
  });
});
