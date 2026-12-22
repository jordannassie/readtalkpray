import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { FormatSection } from "@/components/bible-study/FormatSection";
import { JordanHostCard } from "@/components/bible-study/JordanHostCard";
import { LiveGroupsList } from "@/components/bible-study/LiveGroupsList";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  citiesInState,
  cityPath,
  getState,
  groupsForState,
  listStates,
  placeLabel,
  startGroupHref,
  stateJsonLd,
  stateMetadata,
  statePath,
} from "@/lib/bible-study";
import { jsonLdScript } from "@/lib/seo/jsonld";

export const revalidate = 86400;
export const dynamicParams = true;

type Params = { state: string };

export function generateStaticParams() {
  return listStates().map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const state = getState(stateSlug);
  if (!state) return {};
  return stateMetadata(state);
}

export default async function BibleStudyStatePage({ params }: { params: Promise<Params> }) {
  const { state: stateSlug } = await params;
  const state = getState(stateSlug);
  if (!state) notFound();

  const cities = citiesInState(state.slug);
  const groups = await groupsForState(state.abbr, state.name);
  const schema = stateJsonLd(state, cities);
  const startHref = `/signup?next=${encodeURIComponent(`/app/start?state=${encodeURIComponent(state.abbr)}&country=${encodeURIComponent("United States")}`)}`;

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible-study" />
      <main className="mx-auto max-w-[1100px] px-5 py-10 sm:py-14">
        <Breadcrumbs
          crumbs={[
            { name: "Bible Study", path: "/bible-study" },
            { name: state.name, path: statePath(state.slug) },
          ]}
        />
        <header className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">{state.abbr}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Bible Study Groups in {state.name}</h1>
          <p className="mt-4 text-lg leading-8 text-[#334155]">
            Start a Read Talk Pray group in {state.name}, or join one that is already meeting. Every gathering follows the same simple pattern: Read, Talk, Pray.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <StartGroupLink href={startHref} source="bible_study_state" state={state.abbr} className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
              Start a Group in {state.name}
            </StartGroupLink>
            <Link href="/bible-study" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold">
              All U.S. cities
            </Link>
            <Link href="/bible-study/host-kit" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold">
              Free Host Kit
            </Link>
          </div>
        </header>

        <div className="mt-12">
          <JordanHostCard stateName={state.name} stateAbbr={state.abbr} startHref={startHref} />
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-semibold tracking-tight">Live groups in {state.name}</h2>
          <p className="mt-2 text-base text-[#52627a]">Approved groups we can show publicly right now.</p>
          <div className="mt-6">
            <LiveGroupsList
              groups={groups}
              emptyTitle={`Be among the first hosts in ${state.name}`}
              emptyBody={`No public groups are listed here yet. Start a Read Talk Pray group in ${state.name} in about two minutes, or ask Jordan for personal help.`}
            />
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-semibold tracking-tight">Cities in {state.name}</h2>
          <p className="mt-2 text-base text-[#52627a]">{cities.length} cities with local landing pages for starting a Bible study.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link href={cityPath(city)} className="block rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4 transition hover:border-[#1976F3]">
                  <p className="font-semibold">{placeLabel(city)}</p>
                  <p className="mt-1 text-sm text-[#667085]">{city.metro}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <FormatSection />

        <section className="mt-16 flex flex-wrap gap-3">
          <Link href="/bible/john" className="inline-flex h-11 items-center rounded-full bg-[#f8fafc] px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
            Start reading John
          </Link>
          <Link href="/bible-study/host-kit" className="inline-flex h-11 items-center rounded-full bg-[#f8fafc] px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
            Free Host Kit
          </Link>
          <Link href="/christianity" className="inline-flex h-11 items-center rounded-full bg-[#f8fafc] px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
            Christianity answers
          </Link>
          <StartGroupLink href={startGroupHref()} source="bible_study_state_footer" state={state.abbr} className="inline-flex h-11 items-center rounded-full bg-[#1976F3] px-4 text-sm font-semibold text-white">
            Start a Group
          </StartGroupLink>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
