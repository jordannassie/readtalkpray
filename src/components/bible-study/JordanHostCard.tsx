import Link from "next/link";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { HostInterestForm } from "@/components/bible-study/HostInterestForm";
import { JORDAN_PHOTO } from "@/lib/bible-study/types";
import { startGroupHref } from "@/lib/bible-study/cities";
import { worldStartGroupHref } from "@/lib/bible-study/world-cities";

type Props = {
  cityName?: string;
  stateAbbr?: string;
  stateName?: string;
  countryName?: string;
  startHref?: string;
};

export function JordanHostCard({ cityName, stateAbbr, stateName, countryName, startHref }: Props) {
  const place =
    cityName && countryName
      ? `${cityName}, ${countryName}`
      : cityName && stateAbbr
        ? `${cityName}, ${stateAbbr}`
        : countryName || stateName || "your city";
  const href =
    startHref ??
    (cityName && countryName
      ? worldStartGroupHref({ name: cityName, countryName })
      : startGroupHref(cityName && stateAbbr ? { name: cityName, stateAbbr } : null));

  return (
    <section className="overflow-hidden rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff]">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">A NOTE FROM JORDAN</p>
          <div className="mt-5 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={JORDAN_PHOTO}
              alt="Jordan Nassie, co-founder of Read Talk Pray"
              width={160}
              height={160}
              className="h-24 w-24 rounded-2xl object-cover ring-1 ring-[#e6ebf2] sm:h-28 sm:w-28"
            />
            <div>
              <p className="text-lg font-semibold tracking-tight text-[#142033]">Jordan Nassie</p>
              <p className="text-sm text-[#52627a]">Co-founder, Read Talk Pray</p>
            </div>
          </div>
          <div className="mt-5 space-y-4 text-base leading-7 text-[#334155]">
            <p>
              Hi, I&apos;m Jordan—I&apos;d love to personally help you start a Read Talk Pray Bible study group in{" "}
              <span className="font-semibold text-[#142033]">{place}</span>.
            </p>
            <p>
              You do not need a building, a big budget, or a seminary degree. Gather a few friends, open the Bible, talk honestly, and pray. I am cheering you on and ready to help you host night one.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <StartGroupLink
              href={href}
              source="jordan_host_card"
              city={cityName}
              state={stateAbbr || stateName}
              country={countryName}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
            >
              {cityName
                ? `Start a Group in ${cityName}`
                : countryName
                  ? `Start a Group in ${countryName}`
                  : stateName
                    ? `Start a Group in ${stateName}`
                    : "Start a Group"}
            </StartGroupLink>
            <Link
              href="/why"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
            >
              Read why we started
            </Link>
          </div>
        </div>
        <div className="rounded-[28px] border border-[#e6ebf2] bg-white p-5 sm:p-6">
          <h2 className="text-xl font-semibold tracking-tight text-[#142033]">Ask Jordan for help</h2>
          <p className="mt-1 text-sm leading-relaxed text-[#52627a]">
            Prefer a personal reply first? Send a short note and Jordan will help you get started.
          </p>
          <div className="mt-5">
            <HostInterestForm
              city={cityName ?? ""}
              state={stateAbbr || stateName || ""}
              country={countryName ?? ""}
              regionLabel={countryName && !stateAbbr ? "Country" : "State"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
