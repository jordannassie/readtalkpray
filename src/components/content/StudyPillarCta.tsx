import Link from "next/link";

/** Bottom CTA on Christianity articles inviting course + life help. */
export function StudyPillarCta() {
  return (
    <section className="mt-10 rounded-[28px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-5 sm:p-6">
      <p className="text-xs font-semibold tracking-[0.16em] text-[#1976F3]">KEEP GROWING</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#142033] sm:text-2xl">
        Free Bible study course &amp; life help
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#52627a] sm:text-base">
        Go deeper with a self-paced 12-lesson course, or open a short Read · Talk · Pray guide for whatever you are facing today.
      </p>
      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <Link
          href="/bible-study/course"
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
        >
          Start the free course
        </Link>
        <Link
          href="/help"
          className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
        >
          Explore Life Help
        </Link>
      </div>
    </section>
  );
}
