import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { HelpHubClient } from "@/components/help/HelpHubClient";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HELP_PATH, HELP_TOPICS, helpTopicPath } from "@/lib/help";
import { publicMetadata } from "@/lib/groups/seo";
import { breadcrumbJsonLd, collectionPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const TITLE = "Biblical Help for Real Life";
const DESCRIPTION =
  "Immediate Scripture, Read · Talk · Pray steps, and a prayer for whatever you are facing today—anxiety, grief, marriage, doubt, and more.";

export const metadata: Metadata = publicMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: HELP_PATH,
});

export default function HelpHubPage() {
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: TITLE,
      description: DESCRIPTION,
      path: HELP_PATH,
      items: HELP_TOPICS.map((topic) => ({ name: topic.title, path: helpTopicPath(topic.slug) })),
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Life Help", path: HELP_PATH },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/help" />
      <main>
        <section className="relative overflow-hidden border-b border-[#e6ebf2] bg-[radial-gradient(circle_at_top_left,#e8f1ff,transparent_42%),linear-gradient(180deg,#f7faff_0%,#ffffff_70%)]">
          <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-20">
            <Breadcrumbs crumbs={[{ name: "Life Help", path: HELP_PATH }]} />
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">SCRIPTURE · HONESTY · PRAYER</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{TITLE}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#334155]">
              When life feels heavy, open a short guide: a clear biblical answer, key verses, a Read · Talk · Pray path, and a prayer you can pray right now.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-16">
          <HelpHubClient />

          <section className="mt-16 rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">GO DEEPER</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Want a full path, not just one topic?</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Take the free 12-lesson Bible study course, open a ready-to-pray guide, or find people in your city who read, talk, and pray together.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/bible-study/course"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white"
              >
                Free 12-lesson course
              </Link>
              <Link
                href="/prayers"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#142033]"
              >
                Browse prayers
              </Link>
              <Link
                href="/bible-study"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#142033]"
              >
                Find a Bible study group
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
