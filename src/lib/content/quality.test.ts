import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { DEMO_NAMES, checkQuality, isValidReference, type DraftContent, type QualityContext } from "./quality";

const words = (count: number) => Array.from({ length: count }, () => "word").join(" ");

const context: QualityContext = {
  takenSlugs: new Set(["who-is-jesus"]),
  christianitySlugs: new Set(["who-is-jesus"]),
  blogSlugs: new Set(),
};

const draft: DraftContent = {
  slug: "what-is-grace",
  title: "What Is Grace?",
  contentType: "christianity",
  answerSummary: words(50),
  intro: "Grace is God's kindness to people who have not earned it.",
  bodyMarkdown: "",
  sections: [1, 2, 3].map((index) => ({ heading: `Part ${index}`, paragraphs: [words(100)] })),
  references: ["Ephesians 2:8–9", "John 1:14"],
  faq: [1, 2, 3].map((index) => ({ question: `Question ${index}?`, answer: "An answer." })),
};

test("a complete question passes", () => {
  assert.deepEqual(checkQuality(draft, context), { ok: true, errors: [], warnings: [] });
});

test("each rule reports a problem", () => {
  const broken: [Partial<DraftContent>, RegExp][] = [
    [{ slug: "who-is-jesus" }, /already used/],
    [{ answerSummary: words(20) }, /40-60 words/],
    [{ faq: draft.faq.slice(0, 2) }, /at least 3 questions/],
    [{ references: [] }, /2 Scripture references/],
    [{ references: ["Ephesians 2:8", "Hezekiah 3:1"] }, /not a valid/],
    [{ intro: "TBD" }, /placeholders/],
    [{ intro: "As the NIV puts it." }, /never NIV/],
    [{ intro: "Join the Murfreesboro Group." }, /not real/],
    [{ intro: "Read [more](/christianity/not-a-page)." }, /Broken internal link/],
  ];
  for (const [change, message] of broken) {
    const report = checkQuality({ ...draft, ...change }, context);
    assert.equal(report.ok, false);
    assert.match(report.errors.join(" "), message);
  }
});

test("quoted Scripture asks for a KJV or WEB citation", () => {
  const intro = 'Paul wrote, "For by grace you have been saved through faith, and that not of yourselves."';
  assert.match(checkQuality({ ...draft, intro }, context).warnings.join(" "), /KJV/);
});

test("reference format", () => {
  for (const reference of ["John 3:16", "John 1:1–14", "1 Corinthians 15:3-4", "Psalm 23", "John 14:1–15:5", "Jude 24", "Romans 8:28, 31"]) {
    assert.equal(isValidReference(reference), true, reference);
  }
  for (const reference of ["John 30:1", "Second Peter", "Grace 1:1", ""]) {
    assert.equal(isValidReference(reference), false, reference);
  }
});

test("every demo group and leader name is banned", () => {
  const source = fs.readFileSync(new URL("../groups/demo.ts", import.meta.url), "utf8");
  for (const [, name] of source.matchAll(/(?:\bname|leader_name):\s*"([^"]+)"/g)) {
    assert.ok(DEMO_NAMES.includes(name), name);
  }
});
