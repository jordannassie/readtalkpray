import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { BibleCta } from "@/components/bible/BibleCta";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { StartBibleStudyBanner } from "@/components/bible-study/StartBibleStudyBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { loadTopicVerses } from "@/lib/bible/verse-text";
import { VERSE_TOPICS, VERSE_TOPICS_HUB_PATH, getVerseTopic, verseTopicPath } from "@/lib/bible/verse-topics";
import { getArticle } from "@/lib/christianity/articles";
import { SITE, publicMetadata } from "@/lib/groups/seo";
import { articlePath } from "@/lib/seo/content";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";
import { getTopicHub, topicPath } from "@/lib/seo/topics";

type PageProps = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return VERSE_TOPICS.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const topic = getVerseTopic((await params).topic);
  if (!topic) return {};
  return publicMetadata({
    title: topic.title,
    description: topic.answerSummary.slice(0, 160),
    path: verseTopicPath(topic.slug),
  });
}

export default async function BibleVerseTopicPage({ params }: PageProps) {
  const hub = getVerseTopic((await params).topic);
  if (!hub) notFound();
  const verses = await loadTopicVerses(hub);
  const path = verseTopicPath(hub.slug);
  const crumbs = [
    { name: "Bible", path: "/bible" },
    { name: "Verses by topic", path: VERSE_TOPICS_HUB_PATH },
    { name: hub.name, path },
  ];
  const relatedArticles = hub.relatedChristianitySlugs
    .map((slug) => getArticle(slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));
  const relatedHubs = hub.relatedTopicHubs.map((slug) => getTopicHub(slug)).filter(Boolean);
  const relatedTopics = VERSE_TOPICS.filter((item) => item.slug !== hub.slug).slice(0, 8);

  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: hub.title,
      description: hub.answerSummary,
      path,
      items: verses.map((verse) => ({ name: verse.reference, path: verse.href })),
    }),
    faqPageJsonLd([
      ...hub.faqs,
      {
        question: `What does the Bible say about ${hub.name.toLowerCase()}?`,
        answer: hub.answerSummary,
      },
    ]),
    breadcrumbJsonLd(crumbs),
  );

  const shareUrl = `${SITE}${path}`;

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={hub.title}>
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{hub.title}</h1>
        <div className="mt-5 lg:hidden">
          <ArticleShareRail url={shareUrl} title={hub.title} layout="horizontal" />
        </div>
        <section aria-labelledby="direct-answer" className="mt-6 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6">
          <h2 id="direct-answer" className="text-sm font-semibold tracking-wide text-[#1565d8]">
            What does the Bible say about {hub.name.toLowerCase()}?
          </h2>
          <p className="mt-2 text-lg leading-relaxed text-[#142033]">{hub.answerSummary}</p>
        </section>

        <section aria-labelledby="verses" className="mt-10">
          <h2 id="verses" className="text-2xl font-semibold tracking-tight">
            Key verses (World English Bible)
          </h2>
          <p className="mt-2 text-sm text-[#52627a]">Each verse links to its full chapter so you can read it in context.</p>
          <ol className="mt-6 space-y-6">
            {verses.map((verse) => (
              <li key={verse.reference} className="border-b border-[#e6ebf2] pb-6 last:border-b-0">
                <Link href={verse.href} className="text-sm font-semibold text-[#1976F3] hover:underline">
                  {verse.reference}
                </Link>
                <p className="mt-2 text-base leading-relaxed text-[#1c1c1c]">“{verse.text}”</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="rtp" className="mt-10 rounded-3xl border border-[#d5deea] bg-[#f8fafc] px-5 py-6 sm:px-6">
          <h2 id="rtp" className="text-2xl font-semibold tracking-tight">
            Read · Talk · Pray
          </h2>
          <dl className="mt-4 space-y-4 text-base leading-relaxed text-[#334155]">
            <div>
              <dt className="font-semibold text-[#142033]">Read</dt>
              <dd className="mt-1">{hub.reflection.read}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#142033]">Talk</dt>
              <dd className="mt-1">{hub.reflection.talk}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#142033]">Pray</dt>
              <dd className="mt-1">{hub.reflection.pray}</dd>
            </div>
          </dl>
        </section>

        {hub.faqs.length ? (
          <section aria-labelledby="faq" className="mt-10">
            <h2 id="faq" className="text-2xl font-semibold tracking-tight">
              Frequently asked questions
            </h2>
            <div className="mt-4 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
              {hub.faqs.map((faq) => (
                <div key={faq.question} className="px-5 py-4">
                  <h3 className="text-base font-semibold">{faq.question}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#334155]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {relatedArticles.length || relatedHubs.length ? (
          <section aria-labelledby="related" className="mt-10">
            <h2 id="related" className="text-xl font-semibold tracking-tight">
              Keep exploring
            </h2>
            <ul className="mt-3 space-y-2">
              {relatedArticles.map((article) => (
                <li key={article.slug}>
                  <Link href={articlePath(article.slug)} className="font-medium text-[#1976F3] hover:underline">
                    {article.title}
                  </Link>
                </li>
              ))}
              {relatedHubs.map((item) =>
                item ? (
                  <li key={item.slug}>
                    <Link href={topicPath(item.slug)} className="font-medium text-[#1976F3] hover:underline">
                      {item.name} questions
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="more-topics" className="mt-10">
          <h2 id="more-topics" className="text-xl font-semibold tracking-tight">
            More verse topics
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {relatedTopics.map((topic) => (
              <li key={topic.slug}>
                <Link href={verseTopicPath(topic.slug)} className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]">
                  {topic.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={VERSE_TOPICS_HUB_PATH} className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]">
                All topics
              </Link>
            </li>
          </ul>
        </section>

        <StartBibleStudyBanner source="verse_topic" />
        <BibleCta />
        </ArticleShareLayout>
      </main>
      <SiteFooter />
    </div>
  );
}
