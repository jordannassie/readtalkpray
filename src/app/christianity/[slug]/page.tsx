import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArticleAudioPlayer } from "@/components/article/ArticleAudioPlayer";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { StartBibleStudyBanner } from "@/components/bible-study/StartBibleStudyBanner";
import { StudyPillarCta } from "@/components/content/StudyPillarCta";
import { GrowCta } from "@/components/christianity/GrowCta";
import { LanguageSwitcher } from "@/components/christianity/LanguageSwitcher";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { formatPostDate, renderMarkdown } from "@/lib/blog/posts";
import { ARTICLES, scriptureHref } from "@/lib/christianity/articles";
import { getPublishedArticle } from "@/lib/content/store";
import { SITE } from "@/lib/groups/seo";
import { articleFaqs, articlePath, directAnswer, publishedChristianityArticles, redirectTarget, seoArticleFromContent } from "@/lib/seo/content";
import { withHreflang } from "@/lib/seo/hreflang";
import {
  SPEAKABLE_ANSWER_CLASS,
  articleJsonLd,
  audioObjectJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  jsonLdGraph,
  jsonLdScript,
  qaPageJsonLd,
} from "@/lib/seo/jsonld";
import { OG_SIZE, ogImageUrl } from "@/lib/seo/og";
import { getTopicHub, topicPath } from "@/lib/seo/topics";

type PageProps = { params: Promise<{ slug: string }> };

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const row = await getPublishedArticle(slug);
  if (!row) return {};
  const article = seoArticleFromContent(row);
  const path = articlePath(article.slug);
  const url = `${SITE}${path}`;
  const description = directAnswer(article);
  const custom = article.image;
  const image = custom ? { url: custom, alt: article.title } : { url: ogImageUrl(article.title, article.topic), ...OG_SIZE, alt: article.title };
  const esExists = Boolean(await getPublishedArticle(slug, { locale: "es" }));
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
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: article.title, description, images: [image.url] },
  };
  return esExists ? withHreflang(base, { en: path, es: articlePath(slug, "es") }) : base;
}

export default async function ChristianityArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const target = redirectTarget(slug);
  if (target) permanentRedirect(articlePath(target));
  const row = await getPublishedArticle(slug);
  if (!row) notFound();
  const article = seoArticleFromContent(row);

  const path = articlePath(article.slug);
  const image = article.image;
  const summary = directAnswer(article);
  const faqs = articleFaqs(article);
  const author = article.author ?? "Read Talk Pray";
  const updated = article.updatedAt && article.updatedAt !== article.publishedAt ? article.updatedAt : undefined;
  const hub = article.topicSlug ? getTopicHub(article.topicSlug) : undefined;
  const related = (await publishedChristianityArticles())
    .filter((item) => item.slug !== article.slug && !redirectTarget(item.slug))
    .sort((a, b) => Number(b.topicSlug === article.topicSlug) - Number(a.topicSlug === article.topicSlug))
    .slice(0, 3);
  const esExists = Boolean(await getPublishedArticle(slug, { locale: "es" }));
  const body = [article.intro, ...(article.sections ?? []).flatMap((section) => [section.heading, ...section.paragraphs]), ...(article.paragraphs ?? [])].join(" ");

  const audio = audioObjectJsonLd({
    name: `Listen to this answer: ${article.title}`,
    description: summary,
    path,
    type: "christianity",
    slug: article.slug,
  });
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
      speakable: true,
      audio,
    }),
    audio,
    qaPageJsonLd(article.title, summary === article.intro ? body : `${summary} ${body}`, path),
    faqs.length > 0 && faqPageJsonLd(faqs),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Christianity", path: "/christianity" },
      ...(hub ? [{ name: hub.name, path: topicPath(hub.slug) }] : []),
      { name: article.title, path },
    ]),
  );

  const shareUrl = `${SITE}${path}`;

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/christianity" />
      <main className="mx-auto max-w-3xl px-5 py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={article.title}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-[#1976F3]">
              <Link href="/" className="hover:underline">Home</Link>
              <span className="mx-2 text-[#98a2b3]">/</span>
              <Link href="/christianity" className="hover:underline">Christianity</Link>
              {hub ? (
                <>
                  <span className="mx-2 text-[#98a2b3]">/</span>
                  <Link href={topicPath(hub.slug)} className="hover:underline">{hub.name}</Link>
                </>
              ) : null}
            </nav>
            {esExists ? <LanguageSwitcher current="en" enHref={path} esHref={articlePath(slug, "es")} /> : null}
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight">{article.title}</h1>
          <p className="mt-3 text-sm text-[#52627a]">
            By {author}
            {article.publishedAt ? (
              <> · Published <time dateTime={article.publishedAt}>{formatPostDate(article.publishedAt)}</time></>
            ) : null}
            {updated ? (
              <> · Updated <time dateTime={updated}>{formatPostDate(updated)}</time></>
            ) : null}
          </p>
          <div className="mt-5 lg:hidden">
            <ArticleShareRail url={shareUrl} title={article.title} layout="horizontal" />
          </div>
          <ArticleAudioPlayer slug={article.slug} type="christianity" label="answer" className="mt-6" />
          <section
            aria-labelledby="short-answer"
            className={`mt-6 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6 ${SPEAKABLE_ANSWER_CLASS}`}
          >
            <h2 id="short-answer" className="text-sm font-semibold tracking-wide text-[#1565d8]">Short answer</h2>
            <p className="mt-2 text-lg leading-relaxed text-[#142033]">{summary}</p>
          </section>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={article.title} className="mt-6 h-64 w-full rounded-3xl object-cover sm:h-80" />
          ) : null}
          {summary !== article.intro ? <p className="mt-6 text-lg leading-relaxed text-[#334155]">{article.intro}</p> : null}
          {article.references?.length ? (
            <>
              <h2 className="mt-8 text-sm font-semibold tracking-wide text-[#52627a]">Bible</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {article.references.map((reference) => {
                  const href = scriptureHref(reference);
                  const className = "rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]";
                  return (
                    <li key={reference}>
                      {href ? <Link href={href} className={className}>{reference}</Link> : <span className={className}>{reference}</span>}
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
              <h2 id="faq" className="text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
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
          <h2 className="mt-10 text-xl font-semibold tracking-tight">Related questions</h2>
          <ul className="mt-3 space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={articlePath(item.slug)} className="font-medium text-[#1976F3] hover:underline">{item.title}</Link>
              </li>
            ))}
          </ul>
          <StudyPillarCta />
          <StartBibleStudyBanner source="christianity_article" />
          <GrowCta />
        </ArticleShareLayout>
      </main>
      <SiteFooter />
    </div>
  );
}
