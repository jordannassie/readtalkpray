import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { FaqSection } from "@/components/bible-study/FaqSection";
import { FormatSection } from "@/components/bible-study/FormatSection";
import { JordanHostCard } from "@/components/bible-study/JordanHostCard";
import { LiveGroupsList } from "@/components/bible-study/LiveGroupsList";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  cityFaqs,
  cityJsonLd,
  cityMetadata,
  cityPath,
  featuredCities,
  getCity,
  getState,
  groupsForCity,
  nearbyCities,
  placeLabel,
  startGroupHref,
  statePath,
} from "@/lib/bible-study";
import { jsonLdScript } from "@/lib/seo/jsonld";

export const revalidate = 86400;
export const dynamicParams = true;

type Params = { state: string; city: string };

/** Prefetch a small set at build time; remaining cities render on demand via ISR. */
export function generateStaticParams() {
  return featuredCities(40).map((city) => ({ state: city.stateSlug, city: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { state, city: citySlug } = await params;
  const city = getCity(state, citySlug);
  if (!city) return {};
  return cityMetadata(city);
}

export default async function BibleStudyCityPage({ params }: { params: Promise<Params> }) {
  const { state: stateSlug, city: citySlug } = await params;
  const state = getState(stateSlug);
  const city = getCity(stateSlug, citySlug);
  if (!state || !city) notFound();

  const place = placeLabel(city);
  const groups = await groupsForCity(city.name, city.stateAbbr);
  const nearby = nearbyCities(city, 8);
  const faqs = cityFaqs(city);
  const schema = cityJsonLd(city);
  const startHref = startGroupHref(city);

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible-study" />
      <main className="mx-auto max-w-[1100px] px-5 py-10 sm:py-14">
        <Breadcrumbs
          crumbs={[
            { name: "Bible Study", path: "/bible-study" },
            { name: state.name, path: statePath(state.slug) },
            { name: city.name, path: cityPath(city) },
          ]}
        />

        <header className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">{city.metro.toUpperCase()}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Bible Study in {place}</h1>
          <p className="mt-4 text-lg leading-8 text-[#334155]">
            Looking for a small-group Bible study in {place}? Start a Read Talk Pray group with friends—or ask Jordan to personally help you host night one.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <StartGroupLink href={startHref} source="bible_study_city" city={city.name} state={city.stateAbbr} className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
              Start a Group in {city.name}
            </StartGroupLink>
            <Link href="#ask-jordan" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold">
              Ask Jordan for help
            </Link>
            <Link href="/bible-study/host-kit" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold">
              Free Host Kit
            </Link>
          </div>
        </header>

        <div id="ask-jordan" className="mt-12 scroll-mt-28">
          <JordanHostCard cityName={city.name} stateAbbr={city.stateAbbr} startHref={startHref} />
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-semibold tracking-tight">Groups in {city.name}</h2>
          <div className="mt-6">
            <LiveGroupsList
              groups={groups}
              emptyTitle={`Be the first host in ${city.name}`}
              emptyBody={`No public Read Talk Pray groups are listed in ${place} yet. Start a Bible study group in 2 minutes—or send Jordan a note and he will help you get ready for night one.`}
            />
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-semibold tracking-tight">The zero-prep Read Talk Pray format</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#52627a]">
            You do not need a curriculum binder. Open the Bible, talk honestly, and pray. Most gatherings last about an hour.
          </p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { name: "Read", body: `Open one chapter together—many ${city.name} hosts begin with the Gospel of John.` },
              { name: "Talk", body: "Ask what the passage shows about God, people, and how to live it out this week." },
              { name: "Pray", body: "Pray for one another and put God's Word into action together." },
            ].map((step) => (
              <li key={step.name} className="rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] p-5">
                <p className="text-sm font-semibold tracking-[0.14em] text-[#1976F3]">{step.name.toUpperCase()}</p>
                <p className="mt-2 text-base leading-relaxed text-[#334155]">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <FormatSection cityName={city.name} />

        <section className="mt-16">
          <h2 className="text-3xl font-semibold tracking-tight">Nearby cities</h2>
          <p className="mt-2 text-base text-[#52627a]">Friends across {city.metro} can start a table of their own.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map((item) => (
              <li key={`${item.stateSlug}/${item.slug}`}>
                <Link href={cityPath(item)} className="block rounded-[22px] border border-[#e6ebf2] px-4 py-3 text-sm font-semibold transition hover:border-[#1976F3] hover:text-[#1976F3]">
                  {placeLabel(item)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href={statePath(state.slug)} className="font-semibold text-[#1976F3] hover:underline">
              See all cities in {state.name}
            </Link>
          </p>
        </section>

        <section className="mt-16 rounded-[32px] border border-[#e6ebf2] bg-[#f8fafc] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Helpful next steps</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/bible/john" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
              Read the Gospel of John
            </Link>
            <Link href="/bible-study/host-kit" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
              Free Host Kit
            </Link>
            <Link href="/christianity" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
              Explore Christianity
            </Link>
            <Link href="/why" className="inline-flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
              Why Read Talk Pray
            </Link>
            <StartGroupLink href={startHref} source="bible_study_city_footer" city={city.name} state={city.stateAbbr} className="inline-flex h-11 items-center rounded-full bg-[#1976F3] px-4 text-sm font-semibold text-white">
              Start in {city.name}
            </StartGroupLink>
          </div>
        </section>

        <FaqSection faqs={faqs} />
      </main>
      <SiteFooter />
    </div>
  );
}
