import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { FormatSection } from "@/components/bible-study/FormatSection";
import { JordanHostCard } from "@/components/bible-study/JordanHostCard";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  citiesInCountry,
  countryJsonLd,
  countryMetadata,
  featuredWorldCities,
  getWorldCountry,
  listWorldCountries,
  worldCityPath,
  worldCountryPath,
  worldPlaceLabel,
  worldStartGroupHref,
} from "@/lib/bible-study";
import { jsonLdScript } from "@/lib/seo/jsonld";

export const revalidate = 86400;
export const dynamicParams = true;

type Params = { country: string };

export function generateStaticParams() {
  return listWorldCountries().map((country) => ({ country: country.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { country: countrySlug } = await params;
  const country = getWorldCountry(countrySlug);
  if (!country) return {};
  return countryMetadata(country);
}

export default async function WorldCountryPage({ params }: { params: Promise<Params> }) {
  const { country: countrySlug } = await params;
  const country = getWorldCountry(countrySlug);
  if (!country) notFound();

  const cities = citiesInCountry(country.slug);
  const schema = countryJsonLd(country, cities);
  const startHref = `/signup?next=${encodeURIComponent(`/app/start?country=${encodeURIComponent(country.name)}`)}`;
  const featured = featuredWorldCities(6).filter((city) => city.countrySlug !== country.slug);

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible-study" />
      <main className="mx-auto max-w-[1100px] px-5 py-10 sm:py-14">
        <Breadcrumbs
          crumbs={[
            { name: "Bible Study", path: "/bible-study" },
            { name: country.name, path: worldCountryPath(country.slug) },
          ]}
        />
        <header className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">{country.continent.toUpperCase()}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Bible Study Groups in {country.name}</h1>
          <p className="mt-4 text-lg leading-8 text-[#334155]">
            Start a Read Talk Pray group in {country.name}, or join friends who already gather. Every meeting follows the same simple pattern: Read, Talk, Pray.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <StartGroupLink href={startHref} source="bible_study_world_country" country={country.name} className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
              Start a Group in {country.name}
            </StartGroupLink>
            <Link href="/bible-study" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold">
              All cities
            </Link>
            <Link href="/bible-study/host-kit" className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-6 text-sm font-semibold">
              Free Host Kit
            </Link>
          </div>
        </header>

        <div className="mt-12">
          <JordanHostCard countryName={country.name} startHref={startHref} />
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-semibold tracking-tight">Cities in {country.name}</h2>
          <p className="mt-2 text-base text-[#52627a]">{cities.length} major cities with local landing pages for starting a Bible study.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link href={worldCityPath(city)} className="block rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4 transition hover:border-[#1976F3]">
                  <p className="font-semibold">{worldPlaceLabel(city)}</p>
                  <p className="mt-1 text-sm text-[#667085]">{city.metro}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <FormatSection />

        {featured.length ? (
          <section className="mt-16">
            <h2 className="text-3xl font-semibold tracking-tight">More global cities</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((city) => (
                <li key={`${city.countrySlug}/${city.slug}`}>
                  <Link href={worldCityPath(city)} className="block rounded-[24px] border border-[#e6ebf2] px-5 py-4 text-sm font-semibold transition hover:border-[#1976F3] hover:text-[#1976F3]">
                    {worldPlaceLabel(city)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-16 flex flex-wrap gap-3">
          <Link href="/bible/john" className="inline-flex h-11 items-center rounded-full bg-[#f8fafc] px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
            Start reading John
          </Link>
          <Link href="/bible-study/host-kit" className="inline-flex h-11 items-center rounded-full bg-[#f8fafc] px-4 text-sm font-semibold text-[#1976F3] ring-1 ring-[#d5deea]">
            Free Host Kit
          </Link>
          <StartGroupLink href={worldStartGroupHref()} source="bible_study_world_country_footer" country={country.name} className="inline-flex h-11 items-center rounded-full bg-[#1976F3] px-4 text-sm font-semibold text-white">
            Start a Group
          </StartGroupLink>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
