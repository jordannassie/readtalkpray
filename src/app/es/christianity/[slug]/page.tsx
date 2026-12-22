import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GrowCta } from "@/components/christianity/GrowCta";
import { LanguageSwitcher } from "@/components/christianity/LanguageSwitcher";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { formatPostDate, renderMarkdown } from "@/lib/blog/posts";
import { ES_ARTICLES } from "@/lib/christianity/es-articles";
import { scriptureHref } from "@/lib/christianity/articles";
import { getPublishedArticle } from "@/lib/content/store";
import { SITE } from "@/lib/groups/seo";
import { articleFaqs, articlePath, directAnswer, publishedChristianityArticles, seoArticleFromContent } from "@/lib/seo/content";
import { withHreflang } from "@/lib/seo/hreflang";
import { articleJsonLd, breadcrumbJsonLd, faqPageJsonLd, jsonLdGraph, jsonLdScript, qaPageJsonLd } from "@/lib/seo/jsonld";
import { OG_SIZE, ogImageUrl } from "@/lib/seo/og";
import { getTopicHub, topicPath } from "@/lib/seo/topics";

type PageProps = { params: Promise<{ slug: string }> };

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return ES_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const row = await getPublishedArticle(slug, { locale: "es" });
  if (!row) return {};
  const article = seoArticleFromContent(row);
  const path = articlePath(article.slug, "es");
  const url = `${SITE}${path}`;
  const description = directAnswer(article);
  const custom = article.image;
  const image = custom ? { url: custom, alt: article.title } : { url: ogImageUrl(article.title, article.topic), ...OG_SIZE, alt: article.title };
  const enExists = Boolean(await getPublishedArticle(slug, { locale: "en" }));
  const base: Metadata = {
    title: `${article.title} · Read Talk Pray`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description,
      url,
      siteName: "Read Talk Pray",
      type: "article",
      locale: "es_ES",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: article.title, description, images: [image.url] },
  };
  return enExists ? withHreflang(base, { en: articlePath(slug, "en"), es: path }) : base;
}

export default async function EsChristianityArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const row = await getPublishedArticle(slug, { locale: "es" });
  if (!row) notFound();
  const article = seoArticleFromContent(row);
  const path = articlePath(article.slug, "es");
  const image = article.image;
  const summary = directAnswer(article);
  const faqs = articleFaqs(article);
  const author = article.author ?? "Read Talk Pray";
  const updated = article.updatedAt && article.updatedAt !== article.publishedAt ? article.updatedAt : undefined;
  const hub = article.topicSlug ? getTopicHub(article.topicSlug) : undefined;
  const enExists = Boolean(await getPublishedArticle(slug, { locale: "en" }));
  const related = (await publishedChristianityArticles("es"))
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number(b.topicSlug === article.topicSlug) - Number(a.topicSlug === article.topicSlug))
    .slice(0, 3);
  const body = [article.intro, ...(article.sections ?? []).flatMap((section) => [section.heading, ...section.paragraphs]), ...(article.paragraphs ?? [])].join(" ");

  const schema = jsonLdGraph(
    articleJsonLd({
      headline: article.title,
      description: summary,
      path,
      image: image ?? ogImageUrl(article.title, article.topic),
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author,
      section: hub?.name ?? article.topic,
      keywords: article.keywords,
    }),
    qaPageJsonLd(article.title, summary === article.intro ? body : `${summary} ${body}`, path),
    faqs.length > 0 && faqPageJsonLd(faqs),
    breadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Cristianismo", path: "/es/christianity" },
      ...(hub ? [{ name: hub.name, path: topicPath(hub.slug, "es") }] : []),
      { name: article.title, path },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]" lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/christianity" />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Miga de pan" className="text-sm font-semibold text-[#1976F3]">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span className="mx-2 text-[#98a2b3]">/</span>
            <Link href="/es/christianity" className="hover:underline">
              Cristianismo
            </Link>
            {hub ? (
              <>
                <span className="mx-2 text-[#98a2b3]">/</span>
                <Link href={topicPath(hub.slug, "es")} className="hover:underline">
                  {hub.name}
                </Link>
              </>
            ) : null}
          </nav>
          {enExists ? <LanguageSwitcher current="es" enHref={articlePath(slug, "en")} esHref={path} /> : null}
        </div>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight">{article.title}</h1>
        <p className="mt-3 text-sm text-[#52627a]">
          Por {author}
          {article.publishedAt ? (
            <>
              {" "}
              · Publicado <time dateTime={article.publishedAt}>{formatPostDate(article.publishedAt)}</time>
            </>
          ) : null}
          {updated ? (
            <>
              {" "}
              · Actualizado <time dateTime={updated}>{formatPostDate(updated)}</time>
            </>
          ) : null}
        </p>
        <section aria-labelledby="short-answer" className="mt-6 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6">
          <h2 id="short-answer" className="text-sm font-semibold tracking-wide text-[#1565d8]">
            Respuesta breve
          </h2>
          <p className="mt-2 text-lg leading-relaxed text-[#142033]">{summary}</p>
        </section>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={article.title} className="mt-6 h-64 w-full rounded-3xl object-cover sm:h-80" />
        ) : null}
        {summary !== article.intro ? <p className="mt-6 text-lg leading-relaxed text-[#334155]">{article.intro}</p> : null}
        {article.references?.length ? (
          <>
            <h2 className="mt-8 text-sm font-semibold tracking-wide text-[#52627a]">Biblia</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {article.references.map((reference) => {
                const href = scriptureHref(reference);
                const className = "rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]";
                return (
                  <li key={reference}>
                    {href ? (
                      <Link href={href} className={className}>
                        {reference}
                      </Link>
                    ) : (
                      <span className={className}>{reference}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}
        {article.sections?.length ? (
          <div className="mt-8 space-y-8 text-base leading-relaxed text-[#1c1c1c]">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold tracking-tight text-[#142033]">{section.heading}</h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : row.bodyMarkdown ? (
          <div className="rtp-prose mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(row.bodyMarkdown) }} />
        ) : (
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1c1c1c]">
            {(article.paragraphs ?? []).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
        {article.cta ? (
          <Link href={article.cta.href} className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white">
            {article.cta.label}
          </Link>
        ) : null}
        {faqs.length ? (
          <section aria-labelledby="faq" className="mt-10">
            <h2 id="faq" className="text-2xl font-semibold tracking-tight">
              Preguntas frecuentes
            </h2>
            <div className="mt-4 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
              {faqs.map((faq) => (
                <div key={faq.question} className="px-5 py-4">
                  <h3 className="text-base font-semibold text-[#142033]">{faq.question}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#334155]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}
        <h2 className="mt-10 text-xl font-semibold tracking-tight">Preguntas relacionadas</h2>
        <ul className="mt-3 space-y-2">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={articlePath(item.slug, "es")} className="font-medium text-[#1976F3] hover:underline">
                {item.title}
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
