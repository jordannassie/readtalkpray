import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleShareLayout, ArticleShareRail } from "@/components/article/ArticleShareRail";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { PlanChecklist } from "@/components/reading-plans/PlanChecklist";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { READING_PLANS, READING_PLANS_PATH, getReadingPlan, readingPlanPath } from "@/lib/reading-plans";
import { SITE, publicMetadata } from "@/lib/groups/seo";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  howToJsonLd,
  jsonLdGraph,
  jsonLdScript,
} from "@/lib/seo/jsonld";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return READING_PLANS.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const plan = getReadingPlan((await params).slug);
  if (!plan) return {};
  return publicMetadata({
    title: plan.title,
    description: plan.answerSummary.slice(0, 160),
    path: readingPlanPath(plan.slug),
  });
}

export default async function ReadingPlanPage({ params }: PageProps) {
  const plan = getReadingPlan((await params).slug);
  if (!plan) notFound();

  const path = readingPlanPath(plan.slug);
  const crumbs = [
    { name: "Bible", path: "/bible" },
    { name: "Reading Plans", path: READING_PLANS_PATH },
    { name: plan.shortTitle, path },
  ];
  const shareUrl = `${SITE}${path}`;
  const groupByWeek = plan.slug === "one-year-whole-bible";

  const schema = jsonLdGraph(
    howToJsonLd({
      name: `How to follow the ${plan.title}`,
      description: plan.answerSummary,
      steps: plan.howToSteps,
    }),
    faqPageJsonLd(plan.faqs),
    breadcrumbJsonLd([{ name: "Home", path: "/" }, ...crumbs]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-12 lg:max-w-[52rem]">
        <ArticleShareLayout url={shareUrl} title={plan.title}>
          <Breadcrumbs crumbs={crumbs} />
          <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">
            {plan.durationLabel.toUpperCase()} · {plan.focus.toUpperCase()}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{plan.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#334155]">{plan.answerSummary}</p>
          <div className="mt-5 lg:hidden">
            <ArticleShareRail url={shareUrl} title={plan.title} layout="horizontal" />
          </div>

          <div className="mt-10">
            <PlanChecklist planSlug={plan.slug} dayCount={plan.dayCount} days={plan.days} groupByWeek={groupByWeek} />
          </div>

          {plan.faqs.length ? (
            <section aria-labelledby="faq" className="mt-12">
              <h2 id="faq" className="text-2xl font-semibold tracking-tight">
                Frequently asked questions
              </h2>
              <div className="mt-4 divide-y divide-[#e6ebf2] rounded-3xl border border-[#e6ebf2]">
                {plan.faqs.map((faq) => (
                  <div key={faq.question} className="px-5 py-4">
                    <h3 className="text-base font-semibold text-[#142033]">{faq.question}</h3>
                    <p className="mt-2 text-base leading-relaxed text-[#334155]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-12 rounded-[28px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-5 sm:p-6">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Ready for more?</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52627a] sm:text-base">
              Start a Read Talk Pray group, or take the free 12-lesson course to grow with Scripture day by day.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/bible-study"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
              >
                Start a Read Talk Pray group
              </Link>
              <Link
                href="/bible-study/course"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
              >
                Free 12-lesson course
              </Link>
            </div>
          </section>
        </ArticleShareLayout>
      </main>
      <SiteFooter />
    </div>
  );
}
