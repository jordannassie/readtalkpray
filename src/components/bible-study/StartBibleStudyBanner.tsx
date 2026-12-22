"use client";

import Link from "next/link";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { trackStartGroupClick } from "@/lib/analytics";
import { JORDAN_PHOTO } from "@/lib/bible-study/types";

type Props = {
  source?: string;
};

/** Warm conversion CTA toward the city directory — used on Scripture & Q&A pages. */
export function StartBibleStudyBanner({ source = "content_banner" }: Props) {
  return (
    <section className="mt-12 overflow-hidden rounded-[28px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff]">
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={JORDAN_PHOTO}
          alt="Jordan Nassie, co-founder of Read Talk Pray"
          width={96}
          height={96}
          className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-1 ring-[#e6ebf2] sm:h-24 sm:w-24"
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#1976F3]">START A GROUP</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#142033] sm:text-2xl">
            Start a Bible Study Group in Your City
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#52627a] sm:text-base">
            Gather a few friends, open the Bible, talk honestly, and pray. Find your city or ask Jordan for personal help.
          </p>
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href="/bible-study"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
              onClick={() => trackStartGroupClick({ source })}
            >
              Find your city
            </Link>
            <StartGroupLink
              href="/signup?next=/app/start"
              source={`${source}_start`}
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
            >
              Start a Group
            </StartGroupLink>
          </div>
        </div>
      </div>
    </section>
  );
}
