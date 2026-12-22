import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GrowCta } from "@/components/christianity/GrowCta";
import { LanguageSwitcher } from "@/components/christianity/LanguageSwitcher";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { publicMetadata } from "@/lib/groups/seo";
import { articlePath, articlesForTopic, directAnswer, publishedChristianityArticles } from "@/lib/seo/content";
import { withHreflang } from "@/lib/seo/hreflang";
import { breadcrumbJsonLd, collectionPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";
import { OG_SIZE, ogImageUrl } from "@/lib/seo/og";
import { TOPIC_HUBS, getTopicHub, topicPath, type TopicHub } from "@/lib/seo/topics";

type PageProps = { params: Promise<{ topic: string }> };

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return TOPIC_HUBS.map((hub) => ({ topic: hub.slug }));
}

const heading = (hub: TopicHub) => `${hub.name}: respuestas bíblicas a preguntas comunes`;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topic } = await params;
  const hub = getTopicHub(topic);
  if (!hub) return {};
  const path = topicPath(hub.slug, "es");
  const base = publicMetadata({ title: `Preguntas sobre ${hub.name}`, description: hub.description, path });
  const image = ogImageUrl(heading(hub), hub.name);
  return withHreflang(
    {
      ...base,
      openGraph: { ...base.openGraph, images: [{ url: image, ...OG_SIZE, alt: heading(hub) }], locale: "es_ES" },
      twitter: { ...base.twitter, images: [image] },
    },
    { en: topicPath(hub.slug, "en"), es: path },
  );
}

export default async function EsTopicHubPage({ params }: PageProps) {
  const { topic } = await params;
  const hub = getTopicHub(topic);
  if (!hub) notFound();
  const articles = articlesForTopic(hub, await publishedChristianityArticles("es"));
  const path = topicPath(hub.slug, "es");
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: heading(hub),
      description: hub.description,
      path,
      items: articles.map((article) => ({ name: article.title, path: articlePath(article.slug, "es") })),
    }),
    breadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Cristianismo", path: "/es/christianity" },
      { name: hub.name, path },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]" lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/christianity" />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Miga de pan" className="text-sm text-[#52627a]">
            <Link href="/" className="hover:text-[#1976F3]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <Link href="/es/christianity" className="hover:text-[#1976F3]">
              Cristianismo
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page">{hub.name}</span>
          </nav>
          <LanguageSwitcher current="es" enHref={topicPath(hub.slug, "en")} esHref={path} />
        </div>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight">{heading(hub)}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">{hub.description}</p>
        {articles.length ? (
          <ul className="mt-8 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={articlePath(article.slug, "es")}
                  className="block px-5 py-4 hover:bg-[#f8fafc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1976F3]"
                >
                  <h2 className="text-lg font-semibold text-[#142033]">{article.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#52627a]">{directAnswer(article)}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-base text-[#52627a]">
            Pronto habrá más respuestas en este tema.{" "}
            <Link href="/es/christianity" className="font-semibold text-[#1976F3]">
              Ver todas las preguntas
            </Link>
            .
          </p>
        )}
        <h2 className="mt-10 text-xl font-semibold tracking-tight">Más temas</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {TOPIC_HUBS.filter((item) => item.slug !== hub.slug).map((item) => (
            <li key={item.slug}>
              <Link href={topicPath(item.slug, "es")} className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <GrowCta locale="es" />
      </main>
      <SiteFooter />
    </div>
  );
}
