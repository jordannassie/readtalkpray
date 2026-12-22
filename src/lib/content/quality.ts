import { BOOKS } from "../bible/books";
import type { ContentFaq, ContentSection, ContentType } from "./types";

export type DraftContent = {
  slug: string;
  title: string;
  contentType: ContentType;
  answerSummary: string;
  intro: string;
  bodyMarkdown: string;
  sections: ContentSection[];
  references: string[];
  faq: ContentFaq[];
};

export type QualityContext = {
  /** Slugs already used by seed content or other database rows. */
  takenSlugs: ReadonlySet<string>;
  christianitySlugs: ReadonlySet<string>;
  blogSlugs: ReadonlySet<string>;
};

export type QualityReport = { ok: boolean; errors: string[]; warnings: string[] };

// Demo groups in src/lib/groups/demo.ts are not real and must never be named. quality.test.ts keeps this in sync.
export const DEMO_NAMES = [
  "Franklin Bible Study",
  "Caleb Brooks",
  "Downtown Nashville",
  "Maya Chen",
  "East Nashville Group",
  "Andre Williams",
  "Brentwood Bible Study",
  "Sofia Reyes",
  "Thompson's Station Group",
  "Hannah Cole",
  "12 South Group",
  "Priya Shah",
  "Spring Hill Group",
  "Marcus Hale",
  "Murfreesboro Group",
  "Elena Vasquez",
];

const NOT_PUBLIC_DOMAIN = /\b(NIV|ESV|NLT|NASB|NKJV|CSB|MSG|NRSV|AMP|TPT)\b/;
const PLACEHOLDER = /\b(TODO|TBD|FIXME|lorem ipsum)\b|\[(insert|add|your)\b[^\]]*\]/i;
const CITATION = /\((?:[1-3] )?[A-Z][A-Za-z]+(?: of [A-Z][a-z]+)? \d+:\d+(?:[–-]\d+)?, (?:KJV|WEB)\)/;
const QUOTED_PASSAGE = /["“][^"“”]{40,}["”]/g;

export function countWords(text: string) {
  const plain = text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return plain ? plain.split(" ").length : 0;
}

const BOOK_CHAPTERS = new Map(BOOKS.map((book) => [book.name.toLowerCase(), book.chapterCount]));
BOOK_CHAPTERS.set("psalm", 150);
BOOK_CHAPTERS.set("song of songs", 8);

/** True when the reference names a real book and a chapter that book has. */
export function isValidReference(reference: string) {
  const match = reference
    .trim()
    .replace(/,?\s*\(?(KJV|WEB)\)?$/, "")
    .match(/^(.+?) (\d+)(?::\d+(?:[–-]\d+(?::\d+)?)?(?:, ?\d+(?:[–-]\d+)?)*|[–-]\d+)?$/);
  if (!match) return false;
  const chapters = BOOK_CHAPTERS.get(match[1].toLowerCase());
  const chapter = Number(match[2]);
  // One-chapter books are cited by verse alone, such as "Jude 24".
  if (chapters === 1 && !reference.includes(":")) return chapter >= 1;
  return Boolean(chapters) && chapter >= 1 && chapter <= (chapters as number);
}

function fullText(draft: DraftContent) {
  return [
    draft.title,
    draft.answerSummary,
    draft.intro,
    draft.bodyMarkdown,
    ...draft.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...draft.faq.flatMap((item) => [item.question, item.answer]),
    ...draft.references,
  ].join("\n");
}

export function checkQuality(draft: DraftContent, context: QualityContext): QualityReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const text = fullText(draft);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.slug)) errors.push("Slug must be lowercase words joined by hyphens.");
  if (context.takenSlugs.has(draft.slug)) errors.push(`Slug "${draft.slug}" is already used by another article.`);
  if (!draft.title.trim()) errors.push("Title is missing.");

  const summaryWords = countWords(draft.answerSummary);
  if (summaryWords < 40 || summaryWords > 60) errors.push(`answer_summary must be 40-60 words (it is ${summaryWords}).`);

  const answered = draft.faq.filter((item) => item.question.trim() && item.answer.trim());
  if (answered.length < 3) errors.push(`FAQ needs at least 3 questions with answers (found ${answered.length}).`);

  if (draft.references.length < 2) errors.push("List at least 2 Scripture references.");
  const invalid = draft.references.filter((reference) => !isValidReference(reference));
  if (invalid.length) errors.push(`These references are not a valid "Book 1:2" form: ${invalid.join("; ")}.`);

  if (PLACEHOLDER.test(text)) errors.push("Remove placeholders such as TODO, TBD, or lorem ipsum.");
  const translation = text.match(NOT_PUBLIC_DOMAIN);
  if (translation) errors.push(`Quote only the KJV or WEB, never ${translation[1]}.`);
  for (const name of DEMO_NAMES) {
    if (text.includes(name)) errors.push(`Do not name groups or leaders that are not real ("${name}").`);
  }

  const quotes = text.match(QUOTED_PASSAGE) ?? [];
  if (quotes.length && !CITATION.test(text)) warnings.push('Cite quoted Scripture as "(Book 1:2, KJV)" or "(Book 1:2, WEB)".');
  else if (quotes.length) warnings.push("Check every quoted passage word for word against the KJV or WEB.");

  for (const [, link] of text.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const path = link.split("#")[0].split("?")[0].replace(/\/$/, "");
    const christianity = path.match(/^\/christianity\/([^/]+)$/)?.[1];
    const blog = path.match(/^\/blog\/([^/]+)$/)?.[1];
    if (christianity && christianity !== "topics" && !context.christianitySlugs.has(christianity)) errors.push(`Broken internal link ${link}.`);
    if (blog && !context.blogSlugs.has(blog)) errors.push(`Broken internal link ${link}.`);
  }

  if (draft.contentType === "blog") checkBlog(draft, errors, warnings);
  else {
    if (draft.sections.length < 3) errors.push("Write at least 3 sections with headings.");
    const words = countWords(draft.sections.flatMap((section) => section.paragraphs).join(" "));
    if (words < 250) errors.push(`The answer is too short (${words} words). Write at least 250 words in the sections.`);
  }

  return { ok: errors.length === 0, errors, warnings };
}

function checkBlog(draft: DraftContent, errors: string[], warnings: string[]) {
  const body = draft.bodyMarkdown;
  if (draft.title.length >= 60) errors.push(`Blog titles must be under 60 characters (it is ${draft.title.length}).`);
  const words = countWords(body);
  if (words < 1000) errors.push(`Blog post is too short (${words} words). Aim for 1,200-1,800.`);
  else if (words < 1200 || words > 1800) warnings.push(`Blog post is ${words} words; the content guide asks for 1,200-1,800.`);
  if (/^#\s/m.test(body)) errors.push("Do not use an H1 in the body.");
  if (!/^##\s+FAQ/m.test(body)) errors.push('Missing "## FAQ" section.');
  if (!/^##\s+Conclusion/m.test(body)) errors.push('Missing "## Conclusion" section.');
  const links = [...body.matchAll(/\]\((\/[^)\s]*)\)/g)].map((match) => match[1]);
  if (links.length < 3) errors.push("Add at least 3 internal links.");
  if (!links.some((link) => link.startsWith("/christianity/"))) errors.push("Link at least one /christianity/ article.");
  if (!links.some((link) => link.startsWith("/#groups"))) errors.push("Link the group finder (/#groups).");
  if (!links.some((link) => link.startsWith("/app/start"))) errors.push("Link start-a-group (/app/start).");
}
