import type { Metadata } from "next";
import { ChristianityCenter } from "@/components/christianity/ChristianityCenter";
import { LanguageSwitcher } from "@/components/christianity/LanguageSwitcher";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { publicMetadata } from "@/lib/groups/seo";
import { articlePath, directAnswer, publishedChristianityArticles, searchIndexFromArticles } from "@/lib/seo/content";
import { withHreflang } from "@/lib/seo/hreflang";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const DESCRIPTION =
  "Respuestas sencillas y bíblicas a las grandes preguntas de la vida. Aprende sobre Jesús, el bautismo, la Biblia y los grupos bíblicos.";

export const metadata: Metadata = withHreflang(
  publicMetadata({
    title: "Preguntas sobre el cristianismo",
    description: DESCRIPTION,
    path: "/es/christianity",
  }),
  { en: "/christianity", es: "/es/christianity" },
);

export const revalidate = 3600;

export default async function EsChristianityPage() {
  const articles = await publishedChristianityArticles("es");
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: "Preguntas sobre el cristianismo",
      description: DESCRIPTION,
      path: "/es/christianity",
      items: articles.map((article) => ({ name: article.title, path: articlePath(article.slug, "es") })),
    }),
    faqPageJsonLd(articles.map((article) => ({ question: article.title, answer: directAnswer(article) }))),
    breadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Cristianismo", path: "/es/christianity" },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]" lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/christianity" />
      <main>
        <div className="border-b border-[#e6ebf2] bg-white">
          <div className="mx-auto flex max-w-[1120px] justify-end px-4 py-3 sm:px-6">
            <LanguageSwitcher current="es" enHref="/christianity" esHref="/es/christianity" />
          </div>
        </div>
        <ChristianityCenter locale="es" articles={searchIndexFromArticles(articles)} />
      </main>
      <SiteFooter />
    </div>
  );
}
