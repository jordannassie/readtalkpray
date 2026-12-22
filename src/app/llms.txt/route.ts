import { VERSE_TOPICS, VERSE_TOPICS_HUB_PATH, verseTopicPath } from "@/lib/bible/verse-topics";
import { listPublishedBlogPosts } from "@/lib/blog/published";
import { FEATURED } from "@/lib/christianity/articles";
import { QUESTION_CARDS } from "@/lib/christianity/questions";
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

The site has three public libraries: short, Bible-based answers to questions about Christianity, a free Bible reading section, and a blog about starting and leading a Bible study. Longer excerpts are in [llms-full.txt](${SITE}/llms-full.txt).

## Key pages
- [Home and group finder](${SITE}/): find a Bible group or start one
- [Bible study cities (United States & world)](${SITE}/bible-study): start or join a Bible study group in your city
- [Free Host Kit](${SITE}/bible-study/host-kit): printable 4-week Gospel of John host kit
- [Start a group](${SITE}/app/start): apply to lead a Read Talk Pray group
- [Why Read Talk Pray](${SITE}/why)
- [Statement of faith](${SITE}/statement-of-faith)
- [Leader commitments](${SITE}/leader-commitments)
- [Questions about Christianity](${SITE}/christianity)
- [Preguntas sobre el cristianismo (Español)](${SITE}/es/christianity)
- [Bible](${SITE}/bible): all 66 books, World English Bible (public domain)
- [Bible verses by topic](${SITE}${VERSE_TOPICS_HUB_PATH})
- [Blog](${SITE}/blog): guides to start, lead, and find a Bible study

## Question topics
${TOPIC_HUBS.map((hub) => `- [${hub.name}](${SITE}${topicPath(hub.slug)}): ${hub.description}`).join("\n")}

## Bible
- [Bible home](${SITE}/bible)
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
