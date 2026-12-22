import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { PlanProgressBadge } from "@/components/reading-plans/PlanProgressBadge";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { READING_PLANS, READING_PLANS_PATH, readingPlanPath } from "@/lib/reading-plans";
import { publicMetadata } from "@/lib/groups/seo";
import { breadcrumbJsonLd, collectionPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const title = "Bible Reading Plans";
const description =
  "Start a daily Bible reading plan with live progress tracking. Choose 7 days with Jesus, the Gospels, Psalms & Proverbs, the New Testament, or the whole Bible in a year.";

export const metadata: Metadata = publicMetadata({ title, description, path: READING_PLANS_PATH });

export default function ReadingPlansHubPage() {
  const crumbs = [
    { name: "Bible", path: "/bible" },
    { name: "Reading Plans", path: READING_PLANS_PATH },
  ];
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: title,
      description,
      path: READING_PLANS_PATH,
      items: READING_PLANS.map((plan) => ({ name: plan.title, path: readingPlanPath(plan.slug) })),
    }),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, ...crumbs]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main>
        <section className="relative overflow-hidden border-b border-[#e6ebf2] bg-[radial-gradient(circle_at_top_left,#e8f1ff,transparent_42%),linear-gradient(180deg,#f7faff_0%,#ffffff_70%)]">
          <div className="mx-auto max-w-[1080px] px-5 py-12 sm:py-16">
            <Breadcrumbs crumbs={crumbs} />
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">DAILY SCRIPTURE</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Bible Reading Plans</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[#334155]">
              Choose a plan, open each chapter in the reader, and check off days as you go. Progress stays on this device.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={readingPlanPath("7-day-who-is-jesus")}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white"
              >
                Start with Who Is Jesus?
              </Link>
              <Link
                href="/bible-study/course"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#142033]"
              >
                Free 12-lesson course
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1080px] px-5 py-12 sm:py-16">
          <ul className="grid gap-4 lg:grid-cols-2">
            {READING_PLANS.map((plan) => (
              <li key={plan.slug}>
                <Link
                  href={readingPlanPath(plan.slug)}
                  className="flex h-full flex-col rounded-[28px] border border-[#d5deea] bg-[#f8fafc] p-6 transition hover:border-[#1976F3]"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#1976F3]">{plan.durationLabel.toUpperCase()}</p>
                    <PlanProgressBadge planSlug={plan.slug} dayCount={plan.dayCount} />
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight">{plan.title}</h2>
                  <p className="mt-2 flex-1 text-base leading-7 text-[#52627a]">{plan.description}</p>
                  <p className="mt-4 text-sm font-semibold text-[#1976F3]">Focus: {plan.focus}</p>
                </Link>
              </li>
            ))}
          </ul>

          <section className="mt-14 rounded-[28px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Keep growing with others</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Reading alone is good. Reading, talking, and praying with friends is even better.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/bible" className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white">
                Open the Bible
              </Link>
              <Link
                href="/bible-study/course"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
              >
                Free 12-lesson course
              </Link>
              <Link
                href="/bible-study"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
              >
                Find or start a group
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
