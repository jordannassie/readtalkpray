import { COURSE_LESSONS, COURSE_PATH, courseLessonPath } from "@/lib/course";
import { HELP_TOPICS, HELP_PATH, helpTopicPath } from "@/lib/help";
import { READING_PLANS, READING_PLANS_PATH, readingPlanPath } from "@/lib/reading-plans";
import { articlePath, directAnswer, publishedChristianityArticles, type SeoArticle } from "@/lib/seo/content";

export type AgentSearchType = "all" | "christianity" | "course" | "help" | "reading-plans";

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

const TYPE_SET = new Set<AgentSearchType>(["all", "christianity", "course", "help", "reading-plans"]);

export function parseAgentSearchType(value: string | null): AgentSearchType {
  if (!value) return "all";
  return TYPE_SET.has(value as AgentSearchType) ? (value as AgentSearchType) : "all";
}

export function parseAgentSearchLimit(value: string | null, fallback = 10) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(50, Math.max(1, Math.floor(n)));
}

function tokens(query: string) {
  return query
    .trim()
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter((token) => token.length > 1);
}

function scoreHaystack(haystack: string, words: string[]) {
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

function christianityResults(articles: SeoArticle[], words: string[]): AgentSearchResult[] {
  return articles
    .map((article) => {
      const summary = directAnswer(article);
      const haystack = [article.title, article.topic, summary, article.intro, ...(article.keywords ?? []), ...(article.references ?? [])].join(
        " ",
      );
      const score = scoreHaystack(haystack, words);
      if (!score && words.length) return null;
      return {
        score: score || 0.1,
        result: {
          title: article.title,
          url: articlePath(article.slug),
          type: "christianity" as const,
          summary,
          scriptureRefs: article.references ?? [],
        },
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .sort((a, b) => b.score - a.score)
    .map((item) => item.result);
}

function courseResults(words: string[]): AgentSearchResult[] {
  const hub = {
    score: scoreHaystack("free 12-lesson bible study course read talk pray", words) || (words.length ? 0 : 0.1),
    result: {
      title: "Free 12-Lesson Online Bible Study Course",
      url: COURSE_PATH,
      type: "course" as const,
      summary: "Self-paced Read · Talk · Pray lessons about Jesus, the gospel, prayer, and growing as a disciple—no sign-up required.",
      scriptureRefs: ["John 1", "Romans 5", "Acts 2"],
    },
  };

  const lessons = COURSE_LESSONS.map((lesson) => {
    const refs = lesson.scriptures.map((item) => item.reference);
    const haystack = [lesson.title, lesson.description, lesson.answerSummary, lesson.scriptureFocus, ...refs, ...lesson.talkQuestions].join(" ");
    const score = scoreHaystack(haystack, words);
    if (!score && words.length) return null;
    return {
      score: score || 0.1,
      result: {
        title: `Lesson ${lesson.number}: ${lesson.title}`,
        url: courseLessonPath(lesson.slug),
        type: "course" as const,
        summary: lesson.answerSummary,
        scriptureRefs: refs,
      },
    };
  }).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return [hub, ...lessons]
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.result);
}

function helpResults(words: string[]): AgentSearchResult[] {
  const hub = {
    score: scoreHaystack("life help biblical anxiety grief marriage purpose", words) || (words.length ? 0 : 0.1),
    result: {
      title: "Biblical Help for Real Life",
      url: HELP_PATH,
      type: "help" as const,
      summary: "Short, compassionate Bible guides for anxiety, grief, marriage, doubt, and other real-life seasons.",
      scriptureRefs: ["Philippians 4:6-7", "Psalm 34:18"],
    },
  };

  const topics = HELP_TOPICS.map((topic) => {
    const refs = topic.verses.map((verse) => verse.reference);
    const haystack = [topic.title, topic.name, topic.answerSummary, topic.read, topic.talk, topic.pray, ...refs].join(" ");
    const score = scoreHaystack(haystack, words);
    if (!score && words.length) return null;
    return {
      score: score || 0.1,
      result: {
        title: topic.title,
        url: helpTopicPath(topic.slug),
        type: "help" as const,
        summary: topic.answerSummary,
        scriptureRefs: refs,
      },
    };
  }).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return [hub, ...topics]
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.result);
}

function readingPlanResults(words: string[]): AgentSearchResult[] {
  const hub = {
    score: scoreHaystack("bible reading plans daily scripture checklist", words) || (words.length ? 0 : 0.1),
    result: {
      title: "Bible Reading Plans",
      url: READING_PLANS_PATH,
      type: "reading-plans" as const,
      summary: "Interactive daily Bible reading plans with progress tracking and direct links into every chapter.",
      scriptureRefs: ["John", "Psalms", "Matthew"],
    },
  };

  const plans = READING_PLANS.map((plan) => {
    const haystack = [plan.title, plan.shortTitle, plan.description, plan.answerSummary, plan.focus].join(" ");
    const score = scoreHaystack(haystack, words);
    if (!score && words.length) return null;
    return {
      score: score || 0.1,
      result: {
        title: plan.title,
        url: readingPlanPath(plan.slug),
        type: "reading-plans" as const,
        summary: plan.answerSummary,
        scriptureRefs: plan.focus.split(/,\s*/).filter(Boolean),
      },
    };
  }).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return [hub, ...plans]
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.result);
}

export async function runAgentSearch(query: string, type: AgentSearchType = "all", limit = 10): Promise<AgentSearchResponse> {
  const words = tokens(query);
  const results: AgentSearchResult[] = [];

  if (type === "all" || type === "christianity") {
    const articles = await publishedChristianityArticles("en");
    results.push(...christianityResults(articles, words));
  }
  if (type === "all" || type === "course") {
    results.push(...courseResults(words));
  }
  if (type === "all" || type === "help") {
    results.push(...helpResults(words));
  }
  if (type === "all" || type === "reading-plans") {
    results.push(...readingPlanResults(words));
  }

  // When query is empty, return a small curated mix per requested type.
  const ranked = words.length
    ? results
    : results.slice(0, limit);

  // Deduplicate by URL while preserving order.
  const seen = new Set<string>();
  const unique = ranked.filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });

  const sliced = unique.slice(0, limit);
  return { query, total: sliced.length, results: sliced };
}
