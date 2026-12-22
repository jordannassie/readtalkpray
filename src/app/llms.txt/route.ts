import { VERSE_TOPICS, VERSE_TOPICS_HUB_PATH, verseTopicPath } from "@/lib/bible/verse-topics";
import { listPublishedBlogPosts } from "@/lib/blog/published";
import { FEATURED } from "@/lib/christianity/articles";
import { QUESTION_CARDS } from "@/lib/christianity/questions";
import { COURSE_LESSONS, COURSE_PATH, courseLessonPath } from "@/lib/course";
import { HELP_CATEGORIES, HELP_PATH, HELP_TOPICS, helpTopicPath } from "@/lib/help";
import { BIBLE_PEOPLE, PEOPLE_PATH, TESTAMENT_GROUPS, peoplePath } from "@/lib/people";
import { PRAYER_CATEGORIES, PRAYER_GUIDES, PRAYERS_PATH, prayerPath } from "@/lib/prayers";
import { READING_PLANS, READING_PLANS_PATH, readingPlanPath } from "@/lib/reading-plans";
import { SITE } from "@/lib/groups/seo";
import { articlePath, directAnswer, publishedChristianityArticles } from "@/lib/seo/content";
import { TOPIC_HUBS, topicPath } from "@/lib/seo/topics";

export const revalidate = 3600;

export async function GET() {
  const posts = await listPublishedBlogPosts();
  const articles = await publishedChristianityArticles();
  const esArticles = await publishedChristianityArticles("es");
  const flagshipSlugs = new Set<string>([...FEATURED, ...QUESTION_CARDS].map((card) => card.slug));
  const flagship = articles.filter((article) => flagshipSlugs.has(article.slug));
  const text = `# Read Talk Pray

> Read Talk Pray is a network of simple, locally led Bible groups. People read the Bible together, talk about what it means, and pray together. No donations, no paid staff, no judgement. Only the Bible.

Read Talk Pray helps people find a Bible group near them or start one with a few friends. Groups meet for about one hour, any day, anywhere: homes, coffee shops, workplaces, and campuses.

The site has public libraries for short, Bible-based answers to questions about Christianity and free Bible reading, plus guides on starting and leading a Bible study. Longer excerpts are in [llms-full.txt](${SITE}/llms-full.txt).

## Key pages
- [Home and group finder](${SITE}/): find a Bible group or start one
- [Bible study cities (United States & world)](${SITE}/bible-study): start or join a Bible study group in your city
- [Free 12-lesson online Bible study course](${SITE}${COURSE_PATH}): self-paced Read · Talk · Pray lessons, no sign-up
- [Free Host Kit](${SITE}/bible-study/host-kit): printable 4-week Gospel of John host kit
- [Life Help hub](${SITE}${HELP_PATH}): biblical help for anxiety, grief, marriage, purpose, and more
- [Prayers hub](${SITE}${PRAYERS_PATH}): daily prayers for healing, family, guidance, and more
- [People of the Bible](${SITE}${PEOPLE_PATH}): guides to 30 major Bible figures
- [Bible reading plans](${SITE}${READING_PLANS_PATH}): interactive daily plans with progress tracking
- [Start a group](${SITE}/app/start): apply to lead a Read Talk Pray group
- [Why Read Talk Pray](${SITE}/why)
- [Statement of faith](${SITE}/statement-of-faith)
- [Leader commitments](${SITE}/leader-commitments)
- [Questions about Christianity](${SITE}/christianity)
- [Preguntas sobre el cristianismo (Español)](${SITE}/es/christianity)
- [Bible](${SITE}/bible): all 66 books, World English Bible (public domain)
- [Bible verses by topic](${SITE}${VERSE_TOPICS_HUB_PATH})
- [OpenAPI spec for agents](${SITE}/openapi.json)
- [Public agent search](${SITE}/agent-search): read-only JSON search across Christianity, course, help, reading plans, people, and prayers

## Free Bible study course
${COURSE_LESSONS.map((lesson) => `- [Lesson ${lesson.number}: ${lesson.title}](${SITE}${courseLessonPath(lesson.slug)}): ${lesson.answerSummary}`).join("\n")}

## Life Help topics
${HELP_CATEGORIES.map((category) => {
  const topics = HELP_TOPICS.filter((topic) => topic.category === category.id);
  return `### ${category.name}\n${topics.map((topic) => `- [${topic.title}](${SITE}${helpTopicPath(topic.slug)}): ${topic.answerSummary}`).join("\n")}`;
}).join("\n\n")}

## Prayers
${PRAYER_CATEGORIES.map((category) => {
  const guides = PRAYER_GUIDES.filter((guide) => guide.category === category.id);
  return `### ${category.name}\n${guides.map((guide) => `- [${guide.title}](${SITE}${prayerPath(guide.slug)}): ${guide.shortPrayer}`).join("\n")}`;
}).join("\n\n")}

## People of the Bible
${TESTAMENT_GROUPS.map((group) => {
  const people = BIBLE_PEOPLE.filter((person) => person.testament === group.id);
  return `### ${group.name}\n${people.map((person) => `- [${person.title}](${SITE}${peoplePath(person.slug)}): ${person.answerSummary}`).join("\n")}`;
}).join("\n\n")}

## Bible reading plans
${READING_PLANS.map((plan) => `- [${plan.title}](${SITE}${readingPlanPath(plan.slug)}): ${plan.answerSummary}`).join("\n")}

## Question topics
${TOPIC_HUBS.map((hub) => `- [${hub.name}](${SITE}${topicPath(hub.slug)}): ${hub.description}`).join("\n")}

## Bible
- [Bible home](${SITE}/bible)
- [Bible reading plans](${SITE}${READING_PLANS_PATH})
- [Gospel of John](${SITE}/bible/john): the usual place for a new reader to start
- [Genesis](${SITE}/bible/genesis)
- [Psalms](${SITE}/bible/psalms)
- [Acts](${SITE}/bible/acts)
- [Romans](${SITE}/bible/romans)

## Bible book Q&A hubs
Every book of the Bible has a questions page with overview, FAQs, key chapters, and group-study links (for example [Questions About John](${SITE}/bible/john/questions), [Questions About Genesis](${SITE}/bible/genesis/questions), [Questions About Romans](${SITE}/bible/romans/questions), [Questions About Revelation](${SITE}/bible/revelation/questions)). Pattern: ${SITE}/bible/{book}/questions

## Bible verses about topics
${VERSE_TOPICS.map((topic) => `- [${topic.title}](${SITE}${verseTopicPath(topic.slug)}): ${topic.answerSummary}`).join("\n")}

## Short answers to common questions
${flagship.map((article) => `- [${article.title}](${SITE}${articlePath(article.slug)}): ${directAnswer(article)}`).join("\n")}

## All questions about Christianity
${articles.map((article) => `- [${article.title}](${SITE}${articlePath(article.slug)})`).join("\n")}

## Preguntas en español
${esArticles.map((article) => `- [${article.title}](${SITE}${articlePath(article.slug, "es")})`).join("\n")}

## Blog posts
${posts.map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
