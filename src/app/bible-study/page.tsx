import type { Metadata } from "next";
import Link from "next/link";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { CitySearch } from "@/components/bible-study/CitySearch";
import { FaqSection } from "@/components/bible-study/FaqSection";
import { FormatSection } from "@/components/bible-study/FormatSection";
import { JordanHostCard } from "@/components/bible-study/JordanHostCard";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  cityPath,
  featuredCities,
  hubJsonLd,
  hubMetadata,
  listStates,
  placeLabel,
  startGroupHref,
  statePath,
} from "@/lib/bible-study";
import { jsonLdScript } from "@/lib/seo/jsonld";

export const revalidate = 86400;

export const metadata: Metadata = hubMetadata();

const HUB_FAQS = [
  {
    question: "How do I start a Bible study group with Read Talk Pray?",
    answer: "Search your city, open the city page, and either message Jordan or create a free account to start a group. Hosts follow a simple Read, Talk, Pray format.",
  },
  {
    question: "Can I find an existing group near me?",
    answer: "Yes. City and state pages show live groups when they are available. If none exist yet, you can be the first host.",
  },
  {
    question: "Do groups need a church building?",
    answer: "No. Groups meet in homes, coffee shops, campuses, workplaces, and other everyday places.",
  },
];

export default function BibleStudyHubPage() {
  const featured = featuredCities(24);
  const states = listStates();
  const schema = hubJsonLd([
    ...featured.map((city) => ({ name: placeLabel(city), path: cityPath(city) })),
    ...states.map((state) => ({ name: state.name, path: statePath(state.slug) })),
  ]);

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible-study" />
      <main>
        <section className="relative overflow-hidden border-b border-[#e6ebf2] bg-[radial-gradient(circle_at_top_left,#e8f1ff,transparent_42%),linear-gradient(180deg,#f7faff_0%,#ffffff_70%)]">
          <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
            <div>
              <Breadcrumbs crumbs={[{ name: "Bible Study", path: "/bible-study" }]} />
              <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">UNITED STATES</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
                Start or Join a Bible Study Group in Your City
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#334155]">
                Read Talk Pray helps people across America gather around Scripture—no building, paid local staff, or mandatory donations required. Find your city and start a group in about two minutes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <StartGroupLink href={startGroupHref()} source="bible_study_hub" className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
                  Start a Group
                </StartGroupLink>
                <Link href="/#groups" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#142033]">
                  Find a Group
                </Link>
              </div>
            </div>
            <CitySearch initial={featured.slice(0, 8)} />
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-16">
          <JordanHostCard />

          <section className="mt-16">
            <h2 className="text-3xl font-semibold tracking-tight">Featured U.S. cities</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Major cities where people are searching for a simple Bible study—and where a new host can make a big difference.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((city) => (
                <li key={`${city.stateSlug}/${city.slug}`}>
                  <Link href={cityPath(city)} className="block rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4 transition hover:border-[#1976F3]">
                    <p className="font-semibold text-[#142033]">{placeLabel(city)}</p>
                    <p className="mt-1 text-sm text-[#667085]">{city.metro}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <FormatSection />

          <section className="mt-16">
            <h2 className="text-3xl font-semibold tracking-tight">Browse by state</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              All 50 states and Washington, D.C.—open a state to see cities and start a group nearby.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {states.map((state) => (
                <li key={state.slug}>
                  <Link href={statePath(state.slug)} className="block rounded-2xl border border-[#e6ebf2] px-4 py-3 text-sm font-semibold text-[#142033] transition hover:border-[#1976F3] hover:text-[#1976F3]">
                    {state.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16 rounded-[32px] border border-[#e6ebf2] bg-[#f8fafc] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Keep reading while you prepare</h2>
            <p className="mt-2 text-base leading-7 text-[#52627a]">Many new hosts begin with the Gospel of John and a few friends around a table.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/bible/john" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
                Gospel of John
              </Link>
              <Link href="/christianity" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
                Questions about Christianity
              </Link>
              <Link href="/why" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
                Why Read Talk Pray
              </Link>
            </div>
          </section>

          <FaqSection faqs={HUB_FAQS} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
