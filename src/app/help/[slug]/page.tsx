import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleAudioPlayer } from "@/components/article/ArticleAudioPlayer";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { scriptureHref } from "@/lib/christianity/articles";
import {
  HELP_PATH,
  HELP_TOPICS,
  getHelpCategory,
  getHelpTopic,
  helpTopicPath,
} from "@/lib/help";
import { SITE, publicMetadata } from "@/lib/groups/seo";
import {
  SPEAKABLE_ANSWER_CLASS,
  articleJsonLd,
  audioObjectJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  jsonLdGraph,
  jsonLdScript,
} from "@/lib/seo/jsonld";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return HELP_TOPICS.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const topic = getHelpTopic((await params).slug);
  if (!topic) return {};
  return publicMetadata({
    title: topic.title,
    description: topic.answerSummary.slice(0, 160),
    path: helpTopicPath(topic.slug),
  });
}

export default async function HelpTopicPage({ params }: PageProps) {
  const topic = getHelpTopic((await params).slug);
  if (!topic) notFound();

  const path = helpTopicPath(topic.slug);
  const category = getHelpCategory(topic.category);
  const related = topic.relatedSlugs
    .map((slug) => getHelpTopic(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const crumbs = [
    { name: "Life Help", path: HELP_PATH },
    { name: topic.name, path },
  ];
  const shareUrl = `${SITE}${path}`;

  const audio = audioObjectJsonLd({
    name: `Listen to this guide: ${topic.title}`,
    description: topic.answerSummary,
    path,
    type: "help",
    slug: topic.slug,
  });
  const schema = jsonLdGraph(
    articleJsonLd({
      headline: topic.title,
      description: topic.answerSummary,
      path,
      section: category?.name ?? "Life Help",
      keywords: [topic.name, category?.name ?? "Life Help", "Bible", "prayer"],
      speakable: true,
      audio,
    }),
    audio,
    faqPageJsonLd(topic.faqs),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, ...crumbs]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/help" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={topic.title}>
          <Breadcrumbs crumbs={crumbs} />
          {category ? (
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">{category.name.toUpperCase()}</p>
          ) : null}
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{topic.title}</h1>
          <div className="mt-5 lg:hidden">
            <ArticleShareRail url={shareUrl} title={topic.title} layout="horizontal" />
          </div>
          <ArticleAudioPlayer key={topic.slug} slug={topic.slug} type="help" label="guide" className="mt-6" />

          <section
            aria-labelledby="direct-answer"
            className={`mt-6 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6 ${SPEAKABLE_ANSWER_CLASS}`}
          >
            <h2 id="direct-answer" className="text-sm font-semibold tracking-wide text-[#1565d8]">
              A clear word for right now
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#142033]">{topic.answerSummary}</p>
          </section>

          {topic.crisisNote ? (
            <aside className="mt-6 rounded-3xl border border-[#e6ebf2] bg-[#f8fafc] px-5 py-5 text-sm leading-relaxed text-[#334155] sm:px-6">
              <p className="font-semibold text-[#142033]">If you are in crisis</p>
              <p className="mt-2">
                If you are thinking about hurting yourself or feel unsafe, please get help right away. In the U.S. and Canada, call or text{" "}
                <a href="tel:988" className="font-semibold text-[#1976F3] hover:underline">
                  988
                </a>{" "}
                for the Suicide &amp; Crisis Lifeline (24/7). You are not alone, and reaching out for care is an act of courage—spiritual encouragement below is meant to walk
                with professional help, not replace it.
              </p>
            </aside>
          ) : null}

          <section aria-labelledby="verses" className="mt-10">
            <h2 id="verses" className="text-2xl font-semibold tracking-tight">
              Key Bible verses
            </h2>
            <p className="mt-2 text-sm text-[#52627a]">Each reference links to its chapter so you can read the full context.</p>
            <ol className="mt-6 space-y-6">
              {topic.verses.map((verse) => {
                const href = scriptureHref(verse.reference);
                return (
                  <li key={verse.reference} className="border-b border-[#e6ebf2] pb-6 last:border-b-0">
                    {href ? (
                      <Link href={href} className="text-sm font-semibold text-[#1976F3] hover:underline">
                        {verse.reference}
                      </Link>
                    ) : (
                      <span className="text-sm font-semibold text-[#1976F3]">{verse.reference}</span>
                    )}
                    <p className="mt-2 text-base leading-relaxed text-[#334155]">{verse.takeaway}</p>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-labelledby="rtp" className="mt-10 rounded-3xl border border-[#d5deea] bg-[#f8fafc] px-5 py-6 sm:px-6">
            <h2 id="rtp" className="text-2xl font-semibold tracking-tight">
              Read · Talk · Pray
            </h2>
            <dl className="mt-4 space-y-4 text-base leading-relaxed text-[#334155]">
              <div>
                <dt className="font-semibold text-[#142033]">Read</dt>
                <dd className="mt-1">{topic.read}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#142033]">Talk</dt>
                <dd className="mt-1">{topic.talk}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#142033]">Pray</dt>
                <dd className="mt-1">{topic.pray}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="prayer" className="mt-10">
            <h2 id="prayer" className="text-2xl font-semibold tracking-tight">
              A prayer you can pray now
            </h2>
            <blockquote className="mt-4 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 text-base leading-relaxed text-[#142033] sm:px-6">
              {topic.writtenPrayer}
            </blockquote>
          </section>

          {topic.faqs.length ? (
            <section aria-labelledby="faq" className="mt-10">
              <h2 id="faq" className="text-2xl font-semibold tracking-tight">
                Frequently asked questions
              </h2>
              <div className="mt-4 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
                {topic.faqs.map((faq) => (
                  <div key={faq.question} className="px-5 py-4">
                    <h3 className="text-base font-semibold text-[#142033]">{faq.question}</h3>
                    <p className="mt-2 text-base leading-relaxed text-[#334155]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {related.length ? (
            <section aria-labelledby="related" className="mt-10">
              <h2 id="related" className="text-xl font-semibold tracking-tight">
                Related help topics
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={helpTopicPath(item.slug)}
                      className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={HELP_PATH} className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]">
                    All topics
                  </Link>
                </li>
              </ul>
            </section>
          ) : null}

          <section className="mt-12 rounded-[28px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-5 sm:p-6">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Keep walking with Jesus</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52627a] sm:text-base">
              Take the free 12-lesson course, or find people nearby who open the Bible, talk honestly, and pray together.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/bible-study/course"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
              >
                Free 12-lesson course
              </Link>
              <Link
                href="/bible-study"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
              >
                Find a Bible study group
              </Link>
            </div>
          </section>
        </ArticleShareLayout>
      </main>
      <SiteFooter />
    </div>
  );
}
