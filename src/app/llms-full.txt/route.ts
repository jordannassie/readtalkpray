import { BOOKS } from "@/lib/bible/books";
import { getBookGuide } from "@/lib/bible/guides";
import { VERSE_TOPICS, VERSE_TOPICS_HUB_PATH, verseTopicPath } from "@/lib/bible/verse-topics";
import { listPublishedBlogPosts } from "@/lib/blog/published";
import { COURSE_LESSONS, COURSE_PATH, courseLessonPath } from "@/lib/course";
import { HELP_CATEGORIES, HELP_PATH, HELP_TOPICS, helpTopicPath } from "@/lib/help";
import { BIBLE_PEOPLE, PEOPLE_PATH, TESTAMENT_GROUPS, peoplePath } from "@/lib/people";
import { PRAYER_CATEGORIES, PRAYER_GUIDES, PRAYERS_PATH, prayerPath } from "@/lib/prayers";
import { READING_PLANS, READING_PLANS_PATH, readingPlanPath } from "@/lib/reading-plans";
import { SITE } from "@/lib/groups/seo";
import { articleFaqs, articlePath, articlesForTopic, directAnswer, publishedChristianityArticles } from "@/lib/seo/content";
import { TOPIC_HUBS, topicPath } from "@/lib/seo/topics";

export const revalidate = 3600;

const FLAGSHIP_BOOKS = ["john", "genesis", "acts", "romans", "psalms"];

function bibleSection() {
  return FLAGSHIP_BOOKS.map((slug) => {
    const book = BOOKS.find((item) => item.slug === slug);
    if (!book) return "";
    const guide = getBookGuide(slug);
    const lines = [`### ${book.name}`, `${SITE}/bible/${slug} (${book.chapterCount} chapters)`];
    if (guide?.summary) lines.push("", guide.summary);
    if (guide?.overview?.length) lines.push("", ...guide.overview);
    if (guide?.keyThemes?.length) lines.push("", `Key themes: ${guide.keyThemes.join("; ")}`);
    return lines.join("\n");
  })
    .filter(Boolean)
    .join("\n\n");
}

export async function GET() {
  const articles = await publishedChristianityArticles();
  const esArticles = await publishedChristianityArticles("es");
  const topics = TOPIC_HUBS.map((hub) => {
    const items = articlesForTopic(hub, articles).map((article) => `- [${article.title}](${SITE}${articlePath(article.slug)})`);
    return [`### ${hub.name}`, `${SITE}${topicPath(hub.slug)}`, "", hub.description, ...(items.length ? ["", ...items] : [])].join("\n");
  });
  const answers = articles.map((article) => {
    const answer = directAnswer(article);
    const lines = [`### ${article.title}`, `${SITE}${articlePath(article.slug)}`, "", answer];
    if (article.intro !== answer) lines.push("", article.intro);
    if (article.references?.length) lines.push("", `Scripture: ${article.references.join(", ")}`);
    for (const faq of articleFaqs(article)) lines.push("", `Q: ${faq.question}`, `A: ${faq.answer}`);
    return lines.join("\n");
  });
  const esAnswers = esArticles.map((article) => {
    const answer = directAnswer(article);
    const lines = [`### ${article.title}`, `${SITE}${articlePath(article.slug, "es")}`, "", answer];
    if (article.intro !== answer) lines.push("", article.intro);
    for (const faq of articleFaqs(article)) lines.push("", `P: ${faq.question}`, `R: ${faq.answer}`);
    return lines.join("\n");
  });
  const verseTopics = VERSE_TOPICS.map((topic) =>
    [`### ${topic.title}`, `${SITE}${verseTopicPath(topic.slug)}`, "", topic.answerSummary].join("\n"),
  );
  const posts = (await listPublishedBlogPosts()).map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`);

  const text = `# Read Talk Pray: full text index

> Read Talk Pray is a network of simple, locally led Bible groups. People read the Bible together, talk about what it means, and pray together. No donations, no paid staff, no judgement. Only the Bible.

Short index: ${SITE}/llms.txt

## Bible study cities (United States & world)

Start or join a Read Talk Pray Bible study group in your city: ${SITE}/bible-study
U.S. state pages and global country/city pages help people find or host a simple Read, Talk, Pray gathering near them.
Free printable host kit: ${SITE}/bible-study/host-kit
Free 12-lesson online Bible study course: ${SITE}${COURSE_PATH}
Life Help hub: ${SITE}${HELP_PATH}
Prayers hub: ${SITE}${PRAYERS_PATH}
People of the Bible: ${SITE}${PEOPLE_PATH}
Bible reading plans: ${SITE}${READING_PLANS_PATH}
OpenAPI for agents: ${SITE}/openapi.json
Public agent search: ${SITE}/agent-search

## Free 12-lesson Bible study course

${COURSE_LESSONS.map((lesson) =>
  [
    `### Lesson ${lesson.number}: ${lesson.title}`,
    `${SITE}${courseLessonPath(lesson.slug)}`,
    "",
    lesson.answerSummary,
    "",
    ...lesson.teaching,
    "",
    `Prayer: ${lesson.prayer}`,
  ].join("\n"),
).join("\n\n")}

## Life Help topics

${HELP_CATEGORIES.map((category) => {
  const topics = HELP_TOPICS.filter((topic) => topic.category === category.id);
  return [
    `### ${category.name}`,
    category.description,
    "",
    ...topics.flatMap((topic) => [
      `#### ${topic.title}`,
      `${SITE}${helpTopicPath(topic.slug)}`,
      "",
      topic.answerSummary,
      "",
      `Prayer: ${topic.writtenPrayer}`,
      "",
    ]),
  ].join("\n");
}).join("\n\n")}

## Prayers

${PRAYER_CATEGORIES.map((category) => {
  const guides = PRAYER_GUIDES.filter((guide) => guide.category === category.id);
  return [
    `### ${category.name}`,
    category.description,
    "",
    ...guides.flatMap((guide) => [
      `#### ${guide.title}`,
      `${SITE}${prayerPath(guide.slug)}`,
      "",
      guide.shortPrayer,
      "",
      `Deeper prayer: ${guide.deepPrayer}`,
      "",
    ]),
  ].join("\n");
}).join("\n\n")}

## People of the Bible

${TESTAMENT_GROUPS.map((group) => {
  const people = BIBLE_PEOPLE.filter((person) => person.testament === group.id);
  return [
    `### ${group.name}`,
    group.description,
    "",
    ...people.flatMap((person) => [
      `#### ${person.title}`,
      `${SITE}${peoplePath(person.slug)}`,
      "",
      person.answerSummary,
      "",
      ...person.story,
      "",
    ]),
  ].join("\n");
}).join("\n\n")}

## Bible reading plans

${READING_PLANS.map((plan) =>
  [
    `### ${plan.title}`,
    `${SITE}${readingPlanPath(plan.slug)}`,
    "",
    plan.answerSummary,
    "",
    `Focus: ${plan.focus}`,
    `Days: ${plan.dayCount}`,
    "",
    ...plan.faqs.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`, ""]),
  ].join("\n"),
).join("\n\n")}

## Question topics

${topics.join("\n\n")}

## Answers to questions about Christianity

${answers.join("\n\n")}

## Preguntas en español

${esAnswers.join("\n\n")}

## Bible verses by topic

Index: ${SITE}${VERSE_TOPICS_HUB_PATH}

${verseTopics.join("\n\n")}

## Bible

Every book of the Bible is free to read at ${SITE}/bible (World English Bible, public domain).
Each book also has a Q&A hub at ${SITE}/bible/{book}/questions with overview, FAQs, key chapters, and group-study links.

${bibleSection()}

## Blog posts

${posts.join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
