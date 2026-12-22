import { getAllPosts } from "@/lib/blog/posts";
import { BOOKS } from "@/lib/bible/books";
import { SITE } from "@/lib/groups/seo";
import { articleFaqs, articlePath, articlesForTopic, directAnswer, liveArticles } from "@/lib/seo/content";
import { TOPIC_HUBS, topicPath } from "@/lib/seo/topics";

export const dynamic = "force-static";

const FLAGSHIP_BOOKS = ["john", "genesis", "acts", "romans", "psalms"];

type Guide = { summary?: string; overview?: string[]; keyThemes?: string[] };

async function bookGuide(slug: string): Promise<Guide | undefined> {
  try {
    // The study guides are optional: without the module this falls through to the plain book link.
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const guides = await import("@/lib/bible/guides");
    return guides.getBookGuide(slug);
  } catch {
    return undefined;
  }
}

async function bibleSection() {
  const sections = await Promise.all(
    FLAGSHIP_BOOKS.map(async (slug) => {
      const book = BOOKS.find((item) => item.slug === slug);
      if (!book) return "";
      const guide = await bookGuide(slug);
      const lines = [`### ${book.name}`, `${SITE}/bible/${slug} (${book.chapterCount} chapters)`];
      if (guide?.summary) lines.push("", guide.summary);
      if (guide?.overview?.length) lines.push("", ...guide.overview);
      if (guide?.keyThemes?.length) lines.push("", `Key themes: ${guide.keyThemes.join("; ")}`);
      return lines.join("\n");
    }),
  );
  return sections.filter(Boolean).join("\n\n");
}

export async function GET() {
  const articles = liveArticles();
  const topics = TOPIC_HUBS.map((hub) => {
    const items = articlesForTopic(hub).map((article) => `- [${article.title}](${SITE}${articlePath(article.slug)})`);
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
  const posts = getAllPosts().map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`);

  const text = `# Read Talk Pray: full text index

> Read Talk Pray is a network of simple, locally led Bible groups. People read the Bible together, talk about what it means, and pray together. No donations, no paid staff, no judgement. Only the Bible.

Short index: ${SITE}/llms.txt

## Question topics

${topics.join("\n\n")}

## Answers to questions about Christianity

${answers.join("\n\n")}

## Bible

Every book of the Bible is free to read at ${SITE}/bible (World English Bible, public domain).

${await bibleSection()}

## Blog posts

${posts.join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
