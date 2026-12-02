import { getAllPosts } from "@/lib/blog/posts";
import { ARTICLES } from "@/lib/christianity/articles";
import { SITE } from "@/lib/groups/seo";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts();
  const articles = Array.from(new Map(ARTICLES.map((article) => [article.slug, article])).values());
  const text = `# Read Talk Pray

> Read Talk Pray is a network of simple, locally led Bible groups. People read the Bible together, talk about what it means, and pray together. No donations, no paid staff, no judgement. Only the Bible.

Read Talk Pray helps people find a Bible group near them or start one with a few friends. Groups meet for about one hour, any day, anywhere: homes, coffee shops, workplaces, and campuses.

## Key pages
- [Home and group finder](${SITE}/): find a Bible group or start one
- [Start a group](${SITE}/app/start): apply to lead a Read Talk Pray group
- [Why Read Talk Pray](${SITE}/why)
- [Statement of faith](${SITE}/statement-of-faith)
- [Leader commitments](${SITE}/leader-commitments)
- [Blog](${SITE}/blog): guides to start, lead, and find a Bible study
- [Questions about Christianity](${SITE}/christianity)

## Blog posts
${posts.map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`).join("\n")}

## Questions about Christianity
${articles.map((article) => `- [${article.title}](${SITE}/christianity/${article.slug})`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
