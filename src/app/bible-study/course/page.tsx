import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { CourseProgressBar } from "@/components/course/CourseProgressBar";
import { LessonCompleteBadge } from "@/components/course/LessonCompleteBadge";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { COURSE_LESSONS, COURSE_PATH, courseLessonPath } from "@/lib/course";
import { publicMetadata } from "@/lib/groups/seo";
import { breadcrumbJsonLd, courseJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const TITLE = "Free 12-Lesson Online Bible Study Course";
const DESCRIPTION =
  "A free, self-paced 12-lesson online Bible study course. No sign-up required. About 10–15 minutes per lesson. Built on Read · Talk · Pray.";

export const metadata: Metadata = publicMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: COURSE_PATH,
});

export default function BibleStudyCourseHubPage() {
  const schema = jsonLdGraph(
    courseJsonLd({
      name: TITLE,
      description: DESCRIPTION,
      path: COURSE_PATH,
      lessons: COURSE_LESSONS.map((lesson) => ({
        name: lesson.title,
        path: courseLessonPath(lesson.slug),
        position: lesson.number,
      })),
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible Study", path: "/bible-study" },
      { name: "Free Course", path: COURSE_PATH },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible-study" />
      <main>
        <section className="relative overflow-hidden border-b border-[#e6ebf2] bg-[radial-gradient(circle_at_top_left,#e8f1ff,transparent_42%),linear-gradient(180deg,#f7faff_0%,#ffffff_70%)]">
          <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-20">
            <Breadcrumbs crumbs={[{ name: "Bible Study", path: "/bible-study" }, { name: "Free Course", path: COURSE_PATH }]} />
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">FREE · SELF-PACED · NO SIGN-UP</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{TITLE}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#334155]">
              Twelve warm, Jesus-centered lessons you can finish in 10–15 minutes each. Read key Scripture, talk through honest questions, and pray—alone or with a friend.
            </p>
            <CourseProgressBar className="mt-8 max-w-2xl" />
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-16">
          <section aria-labelledby="lessons">
            <h2 id="lessons" className="text-3xl font-semibold tracking-tight">
              All 12 lessons
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Start anywhere, but Lesson 1 is the best place if you are new. Progress is saved on this device.
            </p>
            <ol className="mt-8 space-y-3">
              {COURSE_LESSONS.map((lesson) => (
                <li key={lesson.slug}>
                  <Link
                    href={courseLessonPath(lesson.slug)}
                    className="flex flex-col gap-3 rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-5 transition hover:border-[#1976F3] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e8f1ff] text-sm font-semibold text-[#1565d8]">
                        {lesson.number}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold text-[#142033]">{lesson.title}</p>
                          <LessonCompleteBadge slug={lesson.slug} />
                        </div>
                        <p className="mt-1 text-sm leading-6 text-[#667085]">{lesson.description}</p>
                        <p className="mt-2 text-xs font-medium text-[#52627a]">
                          {lesson.estimatedMinutes} min · Scripture focus: {lesson.scriptureFocus}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[#1976F3]">Open lesson →</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16 rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">PREFER PEOPLE?</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Prefer to study with people?</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Find or start a local Read Talk Pray group, or grab the free printable 4-week Host Kit for your first gatherings.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/bible-study" className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
                Find or start a group
              </Link>
              <Link
                href="/bible-study/host-kit"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#142033]"
              >
                Free 4-Week Host Kit
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
