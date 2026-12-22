import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleAudioPlayer } from "@/components/article/ArticleAudioPlayer";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { JordanHostCard } from "@/components/bible-study/JordanHostCard";
import { MarkLessonComplete } from "@/components/course/MarkLessonComplete";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { scriptureHref } from "@/lib/christianity/articles";
import {
  COURSE_LESSONS,
  COURSE_PATH,
  courseLessonPath,
  getAdjacentLessons,
  getCourseLesson,
} from "@/lib/course";
import { SITE, publicMetadata } from "@/lib/groups/seo";
import {
  SPEAKABLE_ANSWER_CLASS,
  audioObjectJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  jsonLdGraph,
  jsonLdScript,
  learningResourceJsonLd,
} from "@/lib/seo/jsonld";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSE_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lesson = getCourseLesson((await params).slug);
  if (!lesson) return {};
  return publicMetadata({
    title: `Lesson ${lesson.number}: ${lesson.title}`,
    description: lesson.answerSummary.slice(0, 160),
    path: courseLessonPath(lesson.slug),
  });
}

export default async function CourseLessonPage({ params }: PageProps) {
  const lesson = getCourseLesson((await params).slug);
  if (!lesson) notFound();

  const path = courseLessonPath(lesson.slug);
  const { prev, next } = getAdjacentLessons(lesson.slug);
  const crumbs = [
    { name: "Bible Study", path: "/bible-study" },
    { name: "Free Course", path: COURSE_PATH },
    { name: `Lesson ${lesson.number}`, path },
  ];
  const shareUrl = `${SITE}${path}`;

  const audio = audioObjectJsonLd({
    name: `Listen to this lesson: ${lesson.title}`,
    description: lesson.answerSummary,
    path,
    type: "course",
    slug: lesson.slug,
  });
  const schema = jsonLdGraph(
    learningResourceJsonLd({
      name: lesson.title,
      description: lesson.answerSummary,
      path,
      position: lesson.number,
      timeRequired: `PT${lesson.estimatedMinutes}M`,
      isPartOfPath: COURSE_PATH,
      speakable: true,
      audio,
    }),
    audio,
    lesson.faqs.length > 0 && faqPageJsonLd(lesson.faqs),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, ...crumbs]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible-study" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={lesson.title}>
          <Breadcrumbs crumbs={crumbs} />
          <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">
            LESSON {lesson.number} OF {COURSE_LESSONS.length} · {lesson.estimatedMinutes} MIN
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{lesson.title}</h1>
          <div className="mt-5 lg:hidden">
            <ArticleShareRail url={shareUrl} title={lesson.title} layout="horizontal" />
          </div>
          <ArticleAudioPlayer key={lesson.slug} slug={lesson.slug} type="course" label="lesson" className="mt-6" />

          <section
            aria-labelledby="short-answer"
            className={`mt-6 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 sm:px-6 ${SPEAKABLE_ANSWER_CLASS}`}
          >
            <h2 id="short-answer" className="text-sm font-semibold tracking-wide text-[#1565d8]">
              Short answer
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#142033]">{lesson.answerSummary}</p>
          </section>

          <section aria-labelledby="read" className="mt-10">
            <h2 id="read" className="text-2xl font-semibold tracking-tight">
              1. Read
            </h2>
            <p className="mt-2 text-sm text-[#52627a]">Key Scripture for this lesson. Open each chapter to read in context.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {lesson.scriptures.map((item) => {
                const href = scriptureHref(item.reference);
                const className = "rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8]";
                return (
                  <li key={item.reference}>
                    {href ? (
                      <Link href={href} className={className}>
                        {item.reference}
                      </Link>
                    ) : (
                      <span className={className}>{item.reference}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1c1c1c]">
              {lesson.teaching.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="talk" className="mt-10 rounded-3xl border border-[#d5deea] bg-[#f8fafc] px-5 py-6 sm:px-6">
            <h2 id="talk" className="text-2xl font-semibold tracking-tight">
              2. Talk
            </h2>
            <p className="mt-2 text-sm text-[#52627a]">Reflect alone in a journal, or talk these through with a friend or group.</p>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-[#334155]">
              {lesson.talkQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="pray" className="mt-10">
            <h2 id="pray" className="text-2xl font-semibold tracking-tight">
              3. Pray
            </h2>
            <blockquote className="mt-4 rounded-3xl border border-[#cfe0fb] bg-[#f3f8ff] px-5 py-5 text-base leading-relaxed text-[#142033] sm:px-6">
              {lesson.prayer}
            </blockquote>
          </section>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <MarkLessonComplete slug={lesson.slug} />
            <div className="flex flex-wrap gap-2">
              {prev ? (
                <Link
                  href={courseLessonPath(prev.slug)}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
                >
                  ← Lesson {prev.number}
                </Link>
              ) : null}
              {next ? (
                <Link
                  href={courseLessonPath(next.slug)}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
                >
                  Lesson {next.number} →
                </Link>
              ) : (
                <Link
                  href={COURSE_PATH}
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
                >
                  Back to course
                </Link>
              )}
            </div>
          </div>

          <section className="mt-12 rounded-[28px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-5 sm:p-6">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Ready to study with others?</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52627a] sm:text-base">
              Find a group near you, start one with friends, or message Jordan for personal help hosting.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <Link href="/bible-study" className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white">
                Find or start a Bible study group
              </Link>
              <Link
                href="/help"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
              >
                Explore Life Help
              </Link>
            </div>
          </section>

          <div className="mt-8">
            <JordanHostCard />
          </div>
        </ArticleShareLayout>
      </main>
      <SiteFooter />
    </div>
  );
}
