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
    [{ intro: "Remember the TODO before publishing." }, /placeholders/],
    [{ intro: "Fill in [TODO] here." }, /placeholders/],
    [{ intro: "TODO: write the summary." }, /placeholders/],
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

test("Spanish todo/todos are not treated as placeholders", () => {
  const spanish: DraftContent = {
    ...draft,
    slug: "quien-es-jesus",
    title: "¿Quién es Jesús?",
    intro: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree no se pierda.",
    sections: [
      {
        heading: "La promesa",
        paragraphs: [
          words(80) + " Dios ofrece vida eterna a todos los que creen. El evangelio es para todo el mundo.",
        ],
      },
      { heading: "La cruz", paragraphs: [words(90)] },
      { heading: "La respuesta", paragraphs: [words(90)] },
    ],
    references: ["Juan 3:16", "Romanos 8:28"],
    faq: [
      { question: "¿Quién puede creer?", answer: "Todo aquel que pone su fe en Jesús." },
      { question: "¿Es para todos?", answer: "Sí, la invitación es para todos." },
      { question: "¿Qué debo hacer?", answer: "Confía en Jesús y síguelo." },
    ],
  };
  assert.deepEqual(checkQuality(spanish, context), { ok: true, errors: [], warnings: [] });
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

test("Spanish Scripture references are valid", () => {
  for (const reference of [
    "Juan 3:16",
    "Mateo 9:35",
    "Isaías 53:5",
    "Isaias 53:5",
    "Génesis 1:1",
    "Genesis 1:1",
    "Salmos 23:1",
    "Salmo 23",
    "Hechos 2:38",
    "Romanos 8:28",
    "1 Corintios 13:4",
    "Apocalipsis 21:4",
    "Éxodo 20:1",
    "Exodo 20:1",
    "1 Juan 5:14–15",
    "Judas 24",
  ]) {
    assert.equal(isValidReference(reference), true, reference);
  }
});

test("every demo group and leader name is banned", () => {
  const source = fs.readFileSync(new URL("../groups/demo.ts", import.meta.url), "utf8");
  for (const [, name] of source.matchAll(/(?:\bname|leader_name):\s*"([^"]+)"/g)) {
    assert.ok(DEMO_NAMES.includes(name), name);
  }
});
