import type { Metadata } from "next";
import { LanguageSwitcher } from "@/components/christianity/LanguageSwitcher";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ChristianityCenter } from "@/components/christianity/ChristianityCenter";
import { publicMetadata } from "@/lib/groups/seo";
import { articlePath, directAnswer, publishedChristianityArticles, searchIndexFromArticles } from "@/lib/seo/content";
import { withHreflang } from "@/lib/seo/hreflang";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const DESCRIPTION = "Simple, Bible-based answers to life's biggest questions. Learn about Jesus, baptism, the Bible, and Bible groups.";

export const metadata: Metadata = withHreflang(
  publicMetadata({
    title: "Questions About Christianity",
    description: DESCRIPTION,
    path: "/christianity",
  }),
  { en: "/christianity", es: "/es/christianity" },
);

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
        <div className="border-b border-[#e6ebf2] bg-white">
          <div className="mx-auto flex max-w-[1120px] justify-end px-4 py-3 sm:px-6">
            <LanguageSwitcher current="en" enHref="/christianity" esHref="/es/christianity" />
          </div>
        </div>
        <ChristianityCenter articles={searchIndexFromArticles(articles)} />
      </main>
      <SiteFooter />
    </div>
  );
}
