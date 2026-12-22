import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { PrayersHubClient } from "@/components/prayers/PrayersHubClient";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PRAYERS_PATH, PRAYER_GUIDES, prayerPath } from "@/lib/prayers";
import { publicMetadata } from "@/lib/groups/seo";
import { breadcrumbJsonLd, collectionPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const TITLE = "Prayers for Everyday Life";
const DESCRIPTION =
  "Twenty warm, ready-to-pray guides—morning and bedtime prayers, healing, family, guidance, and more—with Scripture and simple steps.";

export const metadata: Metadata = publicMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PRAYERS_PATH,
});

export default function PrayersHubPage() {
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: TITLE,
      description: DESCRIPTION,
      path: PRAYERS_PATH,
      items: PRAYER_GUIDES.map((guide) => ({ name: guide.title, path: prayerPath(guide.slug) })),
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Prayers", path: PRAYERS_PATH },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/prayers" />
      <main>
        <section className="relative overflow-hidden border-b border-[#e6ebf2] bg-[radial-gradient(circle_at_top_left,#e8f1ff,transparent_42%),linear-gradient(180deg,#f7faff_0%,#ffffff_70%)]">
          <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-20">
            <Breadcrumbs crumbs={[{ name: "Prayers", path: PRAYERS_PATH }]} />
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">SCRIPTURE · HONESTY · PRAYER</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{TITLE}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#334155]">
              Find a short prayer you can pray right now, a deeper prayer to linger with, and Bible verses to pray through—arranged for daily life.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#1976F3]">
              <Link href="/help" className="hover:underline">
                Life Help guides
              </Link>
              <Link href="/bible-study/course" className="hover:underline">
                Free Bible course
              </Link>
              <Link href="/christianity/how-do-i-pray" className="hover:underline">
                How do I pray?
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-16">
          <PrayersHubClient />

          <section className="mt-16 rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">GO DEEPER</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Want more than one prayer?</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Take the free 12-lesson Bible study course, or find people in your city who read, talk, and pray together.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/bible-study/course"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white"
              >
                Free 12-lesson course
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
