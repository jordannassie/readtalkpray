import Link from "next/link";

type Props = {
  bookName: string;
};

/** Conversion card pointing book Q&A hubs toward group study + host kit. */
export function StudyBookWithGroupCta({ bookName }: Props) {
  return (
    <section
      aria-labelledby="study-with-group"
      className="mt-12 rounded-[28px] border border-[#cfe0fb] bg-gradient-to-br from-[#f3f8ff] via-white to-[#eef6ff] px-5 py-6 sm:px-6"
    >
      <p className="text-xs font-semibold tracking-[0.16em] text-[#1976F3]">GROUP STUDY</p>
      <h2 id="study-with-group" className="mt-1 text-2xl font-semibold tracking-tight text-[#142033]">
        Study {bookName} With a Group
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#52627a]">
        Read a chapter together, talk about what you see, and pray. Use the free Host Kit to start a simple four-week rhythm, or find a Bible study near you.
      </p>
      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <Link
          href="/bible-study/host-kit"
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
        >
          Get the free Host Kit
        </Link>
        <Link
          href="/bible-study"
          className="inline-flex h-11 items-center justify-center rounded-full border border-[#d0d5dd] bg-white px-5 text-sm font-semibold text-[#142033]"
        >
          Find a Bible study
        </Link>
      </div>
    </section>
  );
}
