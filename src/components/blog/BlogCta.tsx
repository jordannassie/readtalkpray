import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StoreBadges } from "@/components/layout/SiteFooter";
import { APP_TAGLINE } from "@/lib/appLinks";

export function BlogCta() {
  return (
    <section className="mt-12 rounded-3xl border border-[#c5d9fb] bg-[#eef5ff] p-6 sm:p-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">READ. TALK. PRAY.</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111] sm:text-3xl">Take the next step this week</h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-[#333]">
        Open the Bible with a few people, talk about what it says, and pray together. Download the Read Talk Pray app,
        find a group near you, or start one with the people already in your life.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/#groups"
          className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white"
        >
          Find a Group
          <ArrowUpRight size={16} aria-hidden />
        </Link>
        <Link
          href="/app/start"
          className="inline-flex h-12 items-center justify-center rounded-full border border-[#1976F3] bg-white px-6 text-sm font-semibold text-[#1976F3]"
        >
          Start a Group
        </Link>
      </div>
      <div className="mt-6 border-t border-[#c5d9fb] pt-6">
        <p className="mb-3 text-sm font-semibold text-[#111]">Get the Read Talk Pray app · {APP_TAGLINE}</p>
        <StoreBadges />
      </div>
    </section>
  );
}
