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
  BIBLE_PEOPLE,
  PEOPLE_PATH,
  getBiblePerson,
  getTestamentGroup,
  peoplePath,
} from "@/lib/people";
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
  return BIBLE_PEOPLE.map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const person = getBiblePerson((await params).slug);
  if (!person) return {};
  return publicMetadata({
    title: person.title,
    description: person.answerSummary.slice(0, 160),
    path: peoplePath(person.slug),
  });
}

export default async function BiblePersonPage({ params }: PageProps) {
  const person = getBiblePerson((await params).slug);
  if (!person) notFound();

  const path = peoplePath(person.slug);
  const testament = getTestamentGroup(person.testament);
  const related = person.relatedSlugs
    .map((slug) => getBiblePerson(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const crumbs = [
    { name: "Bible", path: "/bible" },
    { name: "People of the Bible", path: PEOPLE_PATH },
    { name: person.name, path },
  ];
  const shareUrl = `${SITE}${path}`;

  const audio = audioObjectJsonLd({
    name: `Listen to this guide: ${person.title}`,
    description: person.answerSummary,
    path,
    type: "people",
    slug: person.slug,
  });
  const schema = jsonLdGraph(
    articleJsonLd({
      headline: person.title,
      description: person.answerSummary,
      path,
      section: testament?.name ?? "People of the Bible",
      keywords: [person.name, testament?.name ?? "Bible", "Bible people", ...person.keyBooks],
      speakable: true,
      audio,
    }),
    audio,
    faqPageJsonLd(person.faqs),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, ...crumbs]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={person.title}>
          <Breadcrumbs crumbs={crumbs} />
          {testament ? (
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">{testament.name.toUpperCase()}</p>
          ) : null}
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{person.title}</h1>
          <div className="mt-5 lg:hidden">
            <ArticleShareRail url={shareUrl} title={person.title} layout="horizontal" />
          </div>
          <ArticleAudioPlayer key={person.slug} slug={person.slug} type="people" label="guide" className="mt-6" />

          <section
            aria-labelledby="direct-answer"
            className={`mt-6 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6 ${SPEAKABLE_ANSWER_CLASS}`}
          >
            <h2 id="direct-answer" className="text-sm font-semibold tracking-wide text-[#1565d8]">
              Who was {person.name} in the Bible?
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#142033]">{person.answerSummary}</p>
          </section>

          <section aria-labelledby="fast-facts" className="mt-10 rounded-3xl border border-[#d5deea] bg-[#f8fafc] px-5 py-6 sm:px-6">
            <h2 id="fast-facts" className="text-2xl font-semibold tracking-tight">
              Fast Facts
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-[#52627a]">Testament</dt>
                <dd className="mt-1 text-base text-[#142033]">{testament?.name ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-[#52627a]">Role</dt>
                <dd className="mt-1 text-base text-[#142033]">{person.role}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-sm font-semibold text-[#52627a]">Key books</dt>
                <dd className="mt-1 text-base text-[#142033]">{person.keyBooks.join(", ")}</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-[#e6ebf2] pt-5">
              <h3 className="text-sm font-semibold text-[#52627a]">Key verses</h3>
              <ul className="mt-3 space-y-3">
                {person.keyVerses.map((verse) => {
                  const href = scriptureHref(verse.reference);
                  return (
                    <li key={verse.reference}>
                      {href ? (
                        <Link href={href} className="text-sm font-semibold text-[#1976F3] hover:underline">
                          {verse.reference}
                        </Link>
                      ) : (
                        <span className="text-sm font-semibold text-[#1976F3]">{verse.reference}</span>
                      )}
                      <p className="mt-1 text-sm leading-relaxed text-[#334155]">{verse.takeaway}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section aria-labelledby="story" className="mt-10">
            <h2 id="story" className="text-2xl font-semibold tracking-tight">
              Story &amp; Significance
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#334155]">
              {person.story.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="rtp" className="mt-10 rounded-3xl border border-[#d5deea] bg-[#f8fafc] px-5 py-6 sm:px-6">
            <h2 id="rtp" className="text-2xl font-semibold tracking-tight">
              Read · Talk · Pray
            </h2>
            <dl className="mt-4 space-y-4 text-base leading-relaxed text-[#334155]">
              <div>
                <dt className="font-semibold text-[#142033]">Read</dt>
                <dd className="mt-1">{person.read}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#142033]">Talk</dt>
                <dd className="mt-1">{person.talk}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#142033]">Pray</dt>
                <dd className="mt-1">{person.pray}</dd>
              </div>
            </dl>
          </section>

          {person.faqs.length ? (
            <section aria-labelledby="faq" className="mt-10">
              <h2 id="faq" className="text-2xl font-semibold tracking-tight">
                Frequently asked questions
              </h2>
              <div className="mt-4 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
                {person.faqs.map((faq) => (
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
                Related Bible figures
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={peoplePath(item.slug)}
                      className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={PEOPLE_PATH} className="inline-block rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]">
                    All people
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
