"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { HostInterestForm } from "@/components/bible-study/HostInterestForm";
import { JORDAN_PHOTO } from "@/lib/bible-study/types";

export function DontSeeGroupCard() {
  const [messageOpen, setMessageOpen] = useState(false);

  return (
    <section className="mt-5 overflow-hidden rounded-[28px] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={JORDAN_PHOTO}
          alt="Jordan Nassie, co-founder of Read Talk Pray"
          width={96}
          height={96}
          className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-[#e6ebf2] sm:h-24 sm:w-24"
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-semibold tracking-tight text-[#142033]">
            Don’t see a group near you? Talk to Jordan about starting one.
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#52627a]">
            All you need is a Bible and a few people. Meet any day, any time, anywhere, for about one hour —
            Jordan can personally help you launch your group.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <StartGroupLink
              href="/app/start"
              source="homepage_finder"
              className="inline-flex h-12 min-h-11 items-center justify-center gap-2 rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
            >
              Start a Group
              <ArrowRight size={16} aria-hidden />
            </StartGroupLink>
            <button
              type="button"
              aria-expanded={messageOpen}
              aria-controls="homepage-host-form"
              onClick={() => setMessageOpen((open) => !open)}
              className="inline-flex h-12 min-h-11 items-center justify-center gap-2 rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033] transition hover:border-[#1976F3] hover:text-[#1976F3]"
            >
              <MessageCircle size={16} aria-hidden />
              {messageOpen ? "Hide message form" : "Message Jordan"}
            </button>
          </div>
        </div>
      </div>

      {messageOpen ? (
        <div
          id="homepage-host-form"
          className="mt-6 border-t border-[#e6ebf2] pt-6"
        >
          <div className="mx-auto max-w-xl">
            <h3 className="text-lg font-semibold tracking-tight text-[#142033]">Message Jordan</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#52627a]">
              Tell him your city and a little about the friends you hope to gather. He’ll reply personally.
            </p>
            <div className="mt-5">
              <HostInterestForm compact />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
