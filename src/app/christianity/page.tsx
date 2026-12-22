import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ChristianityCenter } from "@/components/christianity/ChristianityCenter";
import { publicMetadata } from "@/lib/groups/seo";
import { articlePath, directAnswer, publishedChristianityArticles, searchIndexFromArticles } from "@/lib/seo/content";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const DESCRIPTION = "Simple, Bible-based answers to life's biggest questions. Learn about Jesus, baptism, the Bible, and Bible groups.";

export const metadata: Metadata = publicMetadata({
  title: "Questions About Christianity",
  description: DESCRIPTION,
  path: "/christianity",
});

export const revalidate = 3600;

export default async function ChristianityPage() {
  const articles = await publishedChristianityArticles();
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: "Questions About Christianity",
      description: DESCRIPTION,
      path: "/christianity",
      items: articles.map((article) => ({ name: article.title, path: articlePath(article.slug) })),
    }),
    faqPageJsonLd(articles.map((article) => ({ question: article.title, answer: directAnswer(article) }))),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Christianity", path: "/christianity" },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/christianity" />
      <main>
        <ChristianityCenter articles={searchIndexFromArticles(articles)} />
      </main>
      <SiteFooter />
    </div>
  );
}
