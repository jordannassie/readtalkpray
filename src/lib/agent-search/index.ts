import { COURSE_LESSONS, COURSE_PATH, courseLessonPath } from "@/lib/course";
import { HELP_TOPICS, HELP_PATH, helpTopicPath } from "@/lib/help";
import { BIBLE_PEOPLE, PEOPLE_PATH, peoplePath } from "@/lib/people";
import { PRAYER_GUIDES, PRAYERS_PATH, prayerPath } from "@/lib/prayers";
import { READING_PLANS, READING_PLANS_PATH, readingPlanPath } from "@/lib/reading-plans";
import {
  articlePath,
  directAnswer,
  liveArticles,
  publishedChristianityArticles,
  type SeoArticle,
} from "@/lib/seo/content";

export type AgentSearchType =
  | "all"
  | "christianity"
  | "course"
  | "help"
  | "reading-plans"
  | "people"
  | "prayers";

export type AgentSearchResult = {
  title: string;
  url: string;
  type: Exclude<AgentSearchType, "all">;
  summary: string;
  scriptureRefs: string[];
};

export type AgentSearchResponse = {
  query: string;
  total: number;
  results: AgentSearchResult[];
};

type RankedResult = { score: number; result: AgentSearchResult };

const TYPE_SET = new Set<AgentSearchType>([
  "all",
  "christianity",
  "course",
  "help",
  "reading-plans",
  "people",
  "prayers",
]);

export function parseAgentSearchType(value: string | null): AgentSearchType {
  if (!value) return "all";
  return TYPE_SET.has(value as AgentSearchType) ? (value as AgentSearchType) : "all";
}

export function parseAgentSearchLimit(value: string | null, fallback = 10) {
  // Number(null) === 0 in JS, which would clamp to limit=1 and hide matches.
  if (value == null || value.trim() === "") return fallback;
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(50, Math.max(1, Math.floor(n)));
}

export function tokens(query: string) {
  return query
    .trim()
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter((token) => token.length > 1);
}

/** Case-insensitive match across a joined haystack; every token must appear. */
export function scoreHaystack(haystack: string, words: string[]) {
  if (!words.length) return 0;
  const text = haystack.toLowerCase();
  let score = 0;
  for (const word of words) {
    if (!text.includes(word)) return 0;
    score += 1;
    if (text.startsWith(word) || text.includes(` ${word}`)) score += 0.25;
  }
  return score;
}

function fieldBoost(fields: string[], words: string[], weight: number) {
  if (!words.length) return 0;
  let boost = 0;
  for (const field of fields) {
    const text = field.toLowerCase();
    if (!text) continue;
    for (const word of words) {
      if (text === word) boost += weight;
      else if (text.includes(word)) boost += weight * 0.5;
    }
  }
  return boost;
}

function joinHaystack(parts: Array<string | null | undefined | string[]>) {
  return parts
    .flatMap((part) => (Array.isArray(part) ? part : [part]))
    .filter((part): part is string => Boolean(part && String(part).trim()))
    .join(" ");
}

function rankMatch(haystack: string, boostFields: string[], words: string[]) {
  const base = scoreHaystack(haystack, words);
  if (!base && words.length) return 0;
  return (base || 0.1) + (base ? fieldBoost(boostFields, words, 1.5) : 0);
}

/** Built-in seed articles plus published Supabase rows, deduped by slug (DB wins). */
export async function christianityCorpus(): Promise<SeoArticle[]> {
  const [seed, published] = await Promise.all([
    Promise.resolve(liveArticles()),
    publishedChristianityArticles("en"),
  ]);
  const bySlug = new Map<string, SeoArticle>();
  for (const article of seed) bySlug.set(article.slug, article);
  for (const article of published) bySlug.set(article.slug, article);
  return [...bySlug.values()];
}

function christianityResults(articles: SeoArticle[], words: string[]): RankedResult[] {
  const ranked: RankedResult[] = [];
  for (const article of articles) {
    const summary = directAnswer(article);
    const tags = article.keywords ?? [];
    const haystack = joinHaystack([
      article.title,
      article.slug,
      article.topic,
      article.topicSlug,
      summary,
      article.intro,
      tags,
      article.references ?? [],
    ]);
    const score = rankMatch(haystack, [article.title, article.slug.replace(/-/g, " "), summary, ...tags], words);
    if (!score) continue;
    ranked.push({
      score,
      result: {
        title: article.title,
        url: articlePath(article.slug),
        type: "christianity",
        summary,
        scriptureRefs: article.references ?? [],
      },
    });
  }
  return ranked;
}

function courseResults(words: string[]): RankedResult[] {
  const ranked: RankedResult[] = [];
  const hubScore = rankMatch(
    "free 12-lesson bible study course read talk pray gospel jesus prayer disciple",
    ["free 12-lesson online bible study course"],
    words,
  );
  if (hubScore) {
    ranked.push({
      score: hubScore,
      result: {
        title: "Free 12-Lesson Online Bible Study Course",
        url: COURSE_PATH,
        type: "course",
        summary:
          "Self-paced Read · Talk · Pray lessons about Jesus, the gospel, prayer, and growing as a disciple—no sign-up required.",
        scriptureRefs: ["John 1", "Romans 5", "Acts 2"],
      },
    });
  }

  for (const lesson of COURSE_LESSONS) {
    const refs = lesson.scriptures.map((item) => item.reference);
    const haystack = joinHaystack([
      lesson.title,
      lesson.slug,
      lesson.description,
      lesson.answerSummary,
      lesson.scriptureFocus,
      refs,
      lesson.talkQuestions,
    ]);
    const score = rankMatch(
      haystack,
      [lesson.title, lesson.slug.replace(/-/g, " "), lesson.answerSummary],
      words,
    );
    if (!score) continue;
    ranked.push({
      score,
      result: {
        title: `Lesson ${lesson.number}: ${lesson.title}`,
        url: courseLessonPath(lesson.slug),
        type: "course",
        summary: lesson.answerSummary,
        scriptureRefs: refs,
      },
    });
  }
  return ranked;
}

function helpResults(words: string[]): RankedResult[] {
  const ranked: RankedResult[] = [];
  const hubScore = rankMatch(
    "life help biblical anxiety grief marriage purpose doubt forgiveness",
    ["biblical help for real life"],
    words,
  );
  if (hubScore) {
    ranked.push({
      score: hubScore,
      result: {
        title: "Biblical Help for Real Life",
        url: HELP_PATH,
        type: "help",
        summary: "Short, compassionate Bible guides for anxiety, grief, marriage, doubt, and other real-life seasons.",
        scriptureRefs: ["Philippians 4:6-7", "Psalm 34:18"],
      },
    });
  }

  for (const topic of HELP_TOPICS) {
    const refs = topic.verses.map((verse) => verse.reference);
    const tags = [topic.category, topic.name];
    const haystack = joinHaystack([
      topic.title,
      topic.slug,
      topic.name,
      topic.category,
      topic.answerSummary,
      topic.read,
      topic.talk,
      topic.pray,
      tags,
      refs,
    ]);
    const score = rankMatch(
      haystack,
      [topic.title, topic.slug.replace(/-/g, " "), topic.name, topic.answerSummary, ...tags],
      words,
    );
    if (!score) continue;
    ranked.push({
      score,
      result: {
        title: topic.title,
        url: helpTopicPath(topic.slug),
        type: "help",
        summary: topic.answerSummary,
        scriptureRefs: refs,
      },
    });
  }
  return ranked;
}

function readingPlanResults(words: string[]): RankedResult[] {
  const ranked: RankedResult[] = [];
  const hubScore = rankMatch(
    "bible reading plans daily scripture checklist gospels psalms",
    ["bible reading plans"],
    words,
  );
  if (hubScore) {
    ranked.push({
      score: hubScore,
      result: {
        title: "Bible Reading Plans",
        url: READING_PLANS_PATH,
        type: "reading-plans",
        summary: "Interactive daily Bible reading plans with progress tracking and direct links into every chapter.",
        scriptureRefs: ["John", "Psalms", "Matthew"],
      },
    });
  }

  for (const plan of READING_PLANS) {
    const haystack = joinHaystack([
      plan.title,
      plan.slug,
      plan.shortTitle,
      plan.description,
      plan.answerSummary,
      plan.focus,
      plan.durationLabel,
    ]);
    const score = rankMatch(
      haystack,
      [plan.title, plan.slug.replace(/-/g, " "), plan.shortTitle, plan.answerSummary],
      words,
    );
    if (!score) continue;
    ranked.push({
      score,
      result: {
        title: plan.title,
        url: readingPlanPath(plan.slug),
        type: "reading-plans",
        summary: plan.answerSummary,
        scriptureRefs: plan.focus.split(/,\s*/).filter(Boolean),
      },
    });
  }
  return ranked;
}

function peopleResults(words: string[]): RankedResult[] {
  const ranked: RankedResult[] = [];
  const hubScore = rankMatch(
    "people of the bible bible characters figures moses david jesus paul mary",
    ["people of the bible"],
    words,
  );
  if (hubScore) {
    ranked.push({
      score: hubScore,
      result: {
        title: "People of the Bible",
        url: PEOPLE_PATH,
        type: "people",
        summary: "Guides to major Old and New Testament figures with story, key verses, and Read · Talk · Pray takeaways.",
        scriptureRefs: ["Genesis 12", "1 Samuel 16", "John 1"],
      },
    });
  }

  for (const person of BIBLE_PEOPLE) {
    const refs = person.keyVerses.map((verse) => verse.reference);
    const haystack = joinHaystack([
      person.title,
      person.slug,
      person.name,
      person.role,
      person.testament,
      person.answerSummary,
      person.story,
      person.keyBooks,
      refs,
    ]);
    const score = rankMatch(
      haystack,
      [person.title, person.slug.replace(/-/g, " "), person.name, person.role, person.answerSummary],
      words,
    );
    if (!score) continue;
    ranked.push({
      score,
      result: {
        title: person.title,
        url: peoplePath(person.slug),
        type: "people",
        summary: person.answerSummary,
        scriptureRefs: refs,
      },
    });
  }
  return ranked;
}

function prayersResults(words: string[]): RankedResult[] {
  const ranked: RankedResult[] = [];
  const hubScore = rankMatch(
    "prayers prayer guides morning bedtime healing anxiety family salvation",
    ["prayers for everyday life"],
    words,
  );
  if (hubScore) {
    ranked.push({
      score: hubScore,
      result: {
        title: "Prayers for Everyday Life",
        url: PRAYERS_PATH,
        type: "prayers",
        summary: "Ready-to-pray guides for morning, healing, family, guidance, and other everyday needs.",
        scriptureRefs: ["Matthew 6:9-13", "Philippians 4:6-7"],
      },
    });
  }

  for (const guide of PRAYER_GUIDES) {
    const refs = guide.verses.map((verse) => verse.reference);
    const haystack = joinHaystack([
      guide.title,
      guide.slug,
      guide.name,
      guide.category,
      guide.shortPrayer,
      guide.deepPrayer,
      guide.read,
      guide.talk,
      guide.pray,
      refs,
    ]);
    const score = rankMatch(
      haystack,
      [guide.title, guide.slug.replace(/-/g, " "), guide.name, guide.shortPrayer],
      words,
    );
    if (!score) continue;
    ranked.push({
      score,
      result: {
        title: guide.title,
        url: prayerPath(guide.slug),
        type: "prayers",
        summary: guide.shortPrayer,
        scriptureRefs: refs,
      },
    });
  }
  return ranked;
}

function finalize(ranked: RankedResult[], query: string, limit: number, words: string[]): AgentSearchResponse {
  const ordered = words.length
    ? [...ranked].sort((a, b) => b.score - a.score || a.result.title.localeCompare(b.result.title))
    : ranked;

  const seen = new Set<string>();
  const unique = ordered.filter((item) => {
    if (seen.has(item.result.url)) return false;
    seen.add(item.result.url);
    return true;
  });

  const results = unique.slice(0, limit).map((item) => item.result);
  return { query, total: results.length, results };
}

export async function runAgentSearch(
  query: string,
  type: AgentSearchType = "all",
  limit = 10,
): Promise<AgentSearchResponse> {
  const words = tokens(query);
  const ranked: RankedResult[] = [];

  if (type === "all" || type === "christianity") {
    ranked.push(...christianityResults(await christianityCorpus(), words));
  }
  if (type === "all" || type === "course") {
    ranked.push(...courseResults(words));
  }
  if (type === "all" || type === "help") {
    ranked.push(...helpResults(words));
  }
  if (type === "all" || type === "reading-plans") {
    ranked.push(...readingPlanResults(words));
  }
  if (type === "all" || type === "people") {
    ranked.push(...peopleResults(words));
  }
  if (type === "all" || type === "prayers") {
    ranked.push(...prayersResults(words));
  }

  return finalize(ranked, query, limit, words);
}
