import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleAudioPlayer } from "@/components/article/ArticleAudioPlayer";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { scriptureHref } from "@/lib/christianity/articles";
import { getHelpTopic, helpTopicPath } from "@/lib/help";
import {
  PRAYERS_PATH,
  PRAYER_GUIDES,
  getPrayerCategory,
  getPrayerGuide,
  prayerPath,
} from "@/lib/prayers";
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
  return PRAYER_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = getPrayerGuide((await params).slug);
  if (!guide) return {};
  return publicMetadata({
    title: guide.title,
    description: guide.shortPrayer.slice(0, 160),
    path: prayerPath(guide.slug),
  });
}

export default async function PrayerGuidePage({ params }: PageProps) {
  const guide = getPrayerGuide((await params).slug);
  if (!guide) notFound();

  const path = prayerPath(guide.slug);
  const category = getPrayerCategory(guide.category);
  const related = guide.relatedSlugs
    .map((slug) => getPrayerGuide(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const helpTopic = guide.helpSlug ? getHelpTopic(guide.helpSlug) : undefined;
  const crumbs = [
    { name: "Prayers", path: PRAYERS_PATH },
    { name: guide.name, path },
  ];
  const shareUrl = `${SITE}${path}`;

  const audio = audioObjectJsonLd({
    name: `Listen & pray along: ${guide.title}`,
    description: guide.shortPrayer,
    path,
    type: "prayers",
    slug: guide.slug,
  });
  const schema = jsonLdGraph(
    articleJsonLd({
      headline: guide.title,
      description: guide.shortPrayer,
      path,
      section: category?.name ?? "Prayers",
      keywords: [guide.name, category?.name ?? "Prayer", "Christian prayer", "Bible"],
      speakable: true,
      audio,
    }),
    audio,
    faqPageJsonLd(guide.faqs),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, ...crumbs]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/prayers" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={guide.title}>
          <Breadcrumbs crumbs={crumbs} />
          {category ? (
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">{category.name.toUpperCase()}</p>
          ) : null}
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{guide.title}</h1>
          <div className="mt-5 lg:hidden">
            <ArticleShareRail url={shareUrl} title={guide.title} layout="horizontal" />
          </div>
          <ArticleAudioPlayer key={guide.slug} slug={guide.slug} type="prayers" label="prayer" className="mt-6" />

          <section
            aria-labelledby="short-prayer"
            className={`mt-6 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6 ${SPEAKABLE_ANSWER_CLASS}`}
          >
            <h2 id="short-prayer" className="text-sm font-semibold tracking-wide text-[#1565d8]">
              A 30-second prayer you can pray now
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#142033]">{guide.shortPrayer}</p>
          </section>

          <section aria-labelledby="deep-prayer" className="mt-10">
            <h2 id="deep-prayer" className="text-2xl font-semibold tracking-tight">
              A Deeper Prayer
            </h2>
            <blockquote className="mt-4 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 text-base leading-relaxed text-[#142033] sm:px-6">
              {guide.deepPrayer}
            </blockquote>
          </section>

          <section aria-labelledby="verses" className="mt-10">
            <h2 id="verses" className="text-2xl font-semibold tracking-tight">
              Bible Verses to Pray Through
            </h2>
            <p className="mt-2 text-sm text-[#52627a]">Each reference links to its chapter so you can read the full context.</p>
            <ol className="mt-6 space-y-6">
              {guide.verses.map((verse) => {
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

          <section aria-labelledby="how-to" className="mt-10 rounded-3xl border border-[#d5deea] bg-[#f8fafc] px-5 py-6 sm:px-6">
            <h2 id="how-to" className="text-2xl font-semibold tracking-tight">
              How to Pray This Today
            </h2>
            <dl className="mt-4 space-y-4 text-base leading-relaxed text-[#334155]">
              <div>
                <dt className="font-semibold text-[#142033]">Read</dt>
                <dd className="mt-1">{guide.read}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#142033]">Talk</dt>
                <dd className="mt-1">{guide.talk}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#142033]">Pray</dt>
                <dd className="mt-1">{guide.pray}</dd>
              </div>
            </dl>
          </section>

          {guide.faqs.length ? (
            <section aria-labelledby="faq" className="mt-10">
              <h2 id="faq" className="text-2xl font-semibold tracking-tight">
                Frequently asked questions
              </h2>
              <div className="mt-4 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
                {guide.faqs.map((faq) => (
                  <div key={faq.question} className="px-5 py-4">
                    <h3 className="text-base font-semibold text-[#142033]">{faq.question}</h3>
                    <p className="mt-2 text-base leading-relaxed text-[#334155]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {related.length || helpTopic ? (
            <section aria-labelledby="related" className="mt-10">
              <h2 id="related" className="text-xl font-semibold tracking-tight">
                Related prayers &amp; help
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={prayerPath(item.slug)}
                      className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                {helpTopic ? (
                  <li>
                    <Link
                      href={helpTopicPath(helpTopic.slug)}
                      className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]"
                    >
                      Life Help: {helpTopic.name}
                    </Link>
                  </li>
                ) : null}
                <li>
                  <Link href={PRAYERS_PATH} className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]">
                    All prayers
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
