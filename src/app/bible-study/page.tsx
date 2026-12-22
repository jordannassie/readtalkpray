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
  featuredPlaceHits,
  featuredWorldCities,
  hubJsonLd,
  hubMetadata,
  listStates,
  listWorldCountries,
  placeLabel,
  startGroupHref,
  statePath,
  worldCityPath,
  worldCountryPath,
  worldPlaceLabel,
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
    answer: "Yes. City and country pages show live groups when they are available. If none exist yet, you can be the first host.",
  },
  {
    question: "Do groups need a church building?",
    answer: "No. Groups meet in homes, coffee shops, campuses, workplaces, and other everyday places.",
  },
  {
    question: "Is this only for the United States?",
    answer: "No. Browse U.S. states or major cities around the world—same simple format everywhere.",
  },
];

export default function BibleStudyHubPage() {
  const featuredUs = featuredCities(18);
  const featuredWorld = featuredWorldCities(18);
  const states = listStates();
  const countries = listWorldCountries();
  const searchInitial = featuredPlaceHits(8);
  const schema = hubJsonLd([
    ...featuredUs.map((city) => ({ name: placeLabel(city), path: cityPath(city) })),
    ...featuredWorld.map((city) => ({ name: worldPlaceLabel(city), path: worldCityPath(city) })),
    ...states.map((state) => ({ name: state.name, path: statePath(state.slug) })),
    ...countries.map((country) => ({ name: country.name, path: worldCountryPath(country.slug) })),
    { name: "Free Host Kit", path: "/bible-study/host-kit" },
    { name: "Free 12-Lesson Bible Study Course", path: "/bible-study/course" },
    { name: "Bible Reading Plans", path: "/bible/reading-plans" },
    { name: "Life Help", path: "/help" },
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
              <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-[#1976F3]">UNITED STATES &amp; WORLD</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
                Start or Join a Bible Study Group in Your City
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#334155]">
                Read Talk Pray helps people around the world gather around Scripture—no building, paid local staff, or mandatory donations required. Find your city and start a group in about two minutes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <StartGroupLink href={startGroupHref()} source="bible_study_hub" className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
                  Start a Group
                </StartGroupLink>
                <Link href="/bible-study/host-kit" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#142033]">
                  Free Host Kit
                </Link>
                <Link href="/#groups" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#142033]">
                  Find a Group
                </Link>
              </div>
            </div>
            <CitySearch initial={searchInitial} />
          </div>
        </section>

        <div className="mx-auto max-w-[1100px] px-5 py-14 sm:py-16">
          <JordanHostCard />

          <section className="mt-16 grid gap-4 lg:grid-cols-3">
            <div className="rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">FREE ONLINE COURSE</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">12-Lesson Bible Study Course</h2>
              <p className="mt-2 text-base leading-7 text-[#52627a]">
                Self-paced lessons with Scripture, discussion questions, and prayer—no sign-up required. About 10–15 minutes each.
              </p>
              <Link href="/bible-study/course" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
                Start the free course
              </Link>
            </div>
            <div className="rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">READING PLANS</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Daily Bible Reading Plans</h2>
              <p className="mt-2 text-base leading-7 text-[#52627a]">
                Interactive plans from 7 days to a full year—check off each day and open every chapter in the Bible reader.
              </p>
              <Link href="/bible/reading-plans" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
                Browse reading plans
              </Link>
            </div>
            <div className="rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">LIFE HELP</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Biblical Help for Real Life</h2>
              <p className="mt-2 text-base leading-7 text-[#52627a]">
                Short guides for anxiety, grief, marriage, doubt, and more—with key verses, Read · Talk · Pray steps, and a prayer.
              </p>
              <Link href="/help" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
                Explore Life Help
              </Link>
            </div>
          </section>

          <section className="mt-16 rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">FREE PRINTABLE</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Start Your First Group Host Kit</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              First-night checklist, ready-to-send invite texts, and four weeks of Gospel of John session guides—print or save as PDF.
            </p>
            <Link href="/bible-study/host-kit" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
              Open the free Host Kit
            </Link>
          </section>

          <section className="mt-16">
            <h2 className="text-3xl font-semibold tracking-tight">Featured U.S. cities</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Major U.S. cities where people are searching for a simple Bible study—and where a new host can make a big difference.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {featuredUs.map((city) => (
                <li key={`${city.stateSlug}/${city.slug}`}>
                  <Link href={cityPath(city)} className="block rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4 transition hover:border-[#1976F3]">
                    <p className="font-semibold text-[#142033]">{placeLabel(city)}</p>
                    <p className="mt-1 text-sm text-[#667085]">{city.metro}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <h2 className="text-3xl font-semibold tracking-tight">Featured cities around the world</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Largest and highest-search cities outside the U.S.—same warm invitation to start a Read Talk Pray table.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {featuredWorld.map((city) => (
                <li key={`${city.countrySlug}/${city.slug}`}>
                  <Link href={worldCityPath(city)} className="block rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4 transition hover:border-[#1976F3]">
                    <p className="font-semibold text-[#142033]">{worldPlaceLabel(city)}</p>
                    <p className="mt-1 text-sm text-[#667085]">{city.metro}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <FormatSection />

          <section className="mt-16">
            <h2 className="text-3xl font-semibold tracking-tight">Browse by U.S. state</h2>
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

          <section className="mt-16">
            <h2 className="text-3xl font-semibold tracking-tight">Browse by country</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">
              Major countries on every continent—open a country to see its largest cities.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {countries.map((country) => (
                <li key={country.slug}>
                  <Link href={worldCountryPath(country.slug)} className="block rounded-2xl border border-[#e6ebf2] px-4 py-3 text-sm font-semibold text-[#142033] transition hover:border-[#1976F3] hover:text-[#1976F3]">
                    {country.name}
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
              <Link href="/bible-study/host-kit" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
                Free Host Kit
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
