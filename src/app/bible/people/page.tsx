import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { PeopleHubClient } from "@/components/people/PeopleHubClient";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BIBLE_PEOPLE, PEOPLE_PATH, peoplePath } from "@/lib/people";
import { publicMetadata } from "@/lib/groups/seo";
import { breadcrumbJsonLd, collectionPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const TITLE = "People of the Bible";
const DESCRIPTION =
  "Meet 30 major Bible figures—from Adam and Eve to Paul—with story, key verses, Fast Facts, and Read · Talk · Pray takeaways.";

export const metadata: Metadata = publicMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PEOPLE_PATH,
});

export default function PeopleHubPage() {
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: TITLE,
      description: DESCRIPTION,
      path: PEOPLE_PATH,
      items: BIBLE_PEOPLE.map((person) => ({ name: person.title, path: peoplePath(person.slug) })),
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Bible", path: "/bible" },
      { name: "People of the Bible", path: PEOPLE_PATH },
    ]),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main>
        <section className="relative overflow-hidden border-b border-[#e6ebf2] bg-[radial-gradient(circle_at_top_left,#e8f1ff,transparent_42%),linear-gradient(180deg,#f7faff_0%,#ffffff_70%)]">
          <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-20">
            <Breadcrumbs
              crumbs={[
                { name: "Bible", path: "/bible" },
                { name: "People of the Bible", path: PEOPLE_PATH },
              ]}
            />
            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">OLD &amp; NEW TESTAMENT</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{TITLE}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#334155]">
              Learn who key Bible figures were, why their stories still matter, and how to Read · Talk · Pray through their lives.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#1976F3]">
              <Link href="/bible" className="hover:underline">
                Read the Bible
              </Link>
              <Link href="/bible/reading-plans" className="hover:underline">
                Reading plans
              </Link>
              <Link href="/bible-study/course" className="hover:underline">
                Free Bible course
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-16">
          <PeopleHubClient />

          <section className="mt-16 rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">GO DEEPER</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Want a full path through Scripture?</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Take the free 12-lesson Bible study course, or find people nearby who open the Bible, talk honestly, and pray together.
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
