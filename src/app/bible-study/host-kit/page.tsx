import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { StartGroupLink } from "@/components/analytics/StartGroupLink";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { CopyInviteButton } from "@/components/bible-study/CopyInviteButton";
import { PrintHostKitButton } from "@/components/bible-study/PrintHostKitButton";
import { BLACK_LOGO, BLACK_LOGO_PNG, GROUP_GUIDE_PDF } from "@/components/brand/host-kit-assets";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { hostKitJsonLd, hostKitMetadata, startGroupHref } from "@/lib/bible-study";
import { JORDAN_PHOTO } from "@/lib/bible-study/types";
import { jsonLdScript } from "@/lib/seo/jsonld";
import "./host-kit.css";

export const revalidate = 86400;

export const metadata: Metadata = hostKitMetadata();

const CHECKLIST = [
  "Pick a day, time, and simple place (home, café, campus lounge).",
  "Invite 2–6 people with a short text—no pressure, just an open Bible.",
  "Print or open Week 1 (John 1) on your phone before guests arrive.",
  "Welcome everyone, pray briefly, then read the chapter out loud together.",
  "Use the Talk questions, share honestly, and close by praying for one another.",
];

const INVITES = [
  {
    audience: "Friends",
    text: "Hey! I’m starting a simple Bible study with Read Talk Pray—read one chapter, talk about it, and pray. Want to join for week one? No prep needed. I’ll send the spot and time.",
  },
  {
    audience: "Neighbors",
    text: "Hi! A few of us are gathering for a short Read Talk Pray Bible study nearby. We just read a chapter, talk honestly, and pray. Would love for you to come—super low-key. Can I share details?",
  },
  {
    audience: "Coworkers",
    text: "I’m hosting a one-hour Read Talk Pray group (read a Bible chapter, talk, pray). Totally voluntary and beginner-friendly. Interested in joining the first week? Happy to send the when/where.",
  },
];

const WEEKS = [
  {
    week: 1,
    title: "John 1 — The Word became flesh",
    href: "/bible/john/1",
    talk: [
      "What does this chapter say about who Jesus is?",
      "Where do you see light and darkness in your own life right now?",
      "How could you respond to Jesus this week?",
    ],
    pray: "Thank God for sending Jesus, and ask Him to help each person take one step toward the light.",
  },
  {
    week: 2,
    title: "John 3 — Born again",
    href: "/bible/john/3",
    talk: [
      "What does Jesus mean by being “born again”?",
      "How does John 3:16 shape the way you see God’s love?",
      "What is one honest question you still have about faith?",
    ],
    pray: "Ask God for new life in Christ and courage to trust Him with open questions.",
  },
  {
    week: 3,
    title: "John 4 — Living water",
    href: "/bible/john/4",
    talk: [
      "What was the woman at the well thirsty for—and what did Jesus offer?",
      "Where are you tempted to look for satisfaction apart from God?",
      "Who in your life needs a kind conversation about Jesus?",
    ],
    pray: "Pray for thirst that only Jesus can fill, and for one person you can love this week.",
  },
  {
    week: 4,
    title: "John 15 — Abide in the vine",
    href: "/bible/john/15",
    talk: [
      "What does it look like to “abide” in Jesus day to day?",
      "How does this chapter describe love for one another?",
      "What fruit do you hope God grows in this group next?",
    ],
    pray: "Ask Jesus to keep you connected to Him and fruitful in love toward one another.",
  },
];

export default function HostKitPage() {
  const schema = hostKitJsonLd();
  const startHref = startGroupHref();

  return (
    <div className="host-kit min-h-screen bg-white text-black print:min-h-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <div className="print:hidden">
        <SiteHeader activeHref="/bible-study" />
      </div>

      <main className="host-kit-sheet mx-auto max-w-[820px] px-5 py-10 sm:px-8 sm:py-14 print:max-w-none print:overflow-visible">
        <div className="print:hidden">
          <Breadcrumbs
            crumbs={[
              { name: "Bible Study", path: "/bible-study" },
              { name: "Host Kit", path: "/bible-study/host-kit" },
            ]}
          />
        </div>

        {/* Cover — matches the white-cover Read Talk Pray PDF guide */}
        <header className="host-kit-cover mt-8 flex flex-col items-center text-center print:mt-0 print:block">
          <picture>
            <source srcSet={BLACK_LOGO} type="image/webp" />
            <img
              src={BLACK_LOGO_PNG}
              alt="Read Talk Pray"
              width={1254}
              height={1254}
              className="host-kit-logo mx-auto h-auto w-[180px] object-contain sm:w-[220px] print:w-[160px]"
            />
          </picture>
          <p className="mt-8 text-[11px] font-semibold tracking-[0.22em] text-black print:mt-5">FREE HOST KIT</p>
          <h1 className="mt-3 max-w-xl text-3xl font-black tracking-tight text-black sm:text-4xl print:mx-auto print:text-[26px]">
            How to Start Your First Bible Group
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-[#222] sm:text-lg print:mx-auto print:text-[15px] print:leading-6">
            Everything you need for a simple, one-hour Read Talk Pray gathering—checklist, invite texts, and four weeks in the Gospel of John.
          </p>
          <p className="mt-3 max-w-lg text-base leading-7 text-[#222] print:mx-auto print:text-[15px] print:leading-6">
            No building. No paid staff. Just people and the Bible.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center print:hidden">
            <PrintHostKitButton />
            <a
              href={GROUP_GUIDE_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-black bg-white px-6 text-sm font-semibold text-black"
            >
              <Download size={18} aria-hidden />
              Original start guide PDF
            </a>
          </div>
        </header>

        {/* Jordan welcome — warm personal note under the brand cover */}
        <section className="host-kit-jordan mt-12 border border-black/10 bg-[#fafafa] p-5 sm:p-6 print:mt-8 print:border-black print:bg-white">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center print:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={JORDAN_PHOTO}
              alt="Jordan Nassie, co-founder of Read Talk Pray"
              width={128}
              height={128}
              className="h-28 w-28 shrink-0 rounded-none object-cover ring-1 ring-black/10 sm:h-32 sm:w-32 print:mb-3 print:h-20 print:w-20"
            />
            <div className="min-w-0 text-left">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-black">A WELCOME FROM JORDAN</p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-black">Jordan Nassie · Co-founder</p>
              <p className="mt-3 text-base leading-7 text-[#222] print:text-[15px] print:leading-6">
                Hi, I&apos;m Jordan—I&apos;d love to help you start a Read Talk Pray Bible study group. I made this kit so night one feels simple and personal. Keep the rhythm: Read. Talk. Pray. I am cheering you on.
              </p>
            </div>
          </div>
        </section>

        {/* No break-inside:avoid on this whole section — it is taller than one page with invites nearby and clips later weeks in Safari/Chrome print. */}
        <section className="mt-12 print:mt-8">
          <h2 className="border-b-2 border-black pb-2 text-2xl font-black tracking-tight text-black print:text-xl">First Night Host Checklist</h2>
          <p className="mt-3 text-base leading-7 text-[#333] print:text-[15px] print:leading-6">Five steps. Zero seminary degree needed.</p>
          <ol className="mt-6 space-y-0">
            {CHECKLIST.map((item, index) => (
              <li key={item} className="host-kit-checklist-item flex gap-4 border-b border-black/15 py-4 print:border-black/40 print:py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-black text-sm font-bold text-white print:mb-1 print:inline-flex">
                  {index + 1}
                </span>
                <span className="pt-0.5 text-base leading-7 text-[#222] print:text-[15px] print:leading-6">{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 print:mt-8">
          <h2 className="border-b-2 border-black pb-2 text-2xl font-black tracking-tight text-black print:text-xl">Ready-to-send invite texts</h2>
          <p className="mt-3 text-base leading-7 text-[#333] print:text-[15px] print:leading-6">Copy, personalize, and send. Keep it warm and low-pressure.</p>
          <ul className="mt-6 space-y-5 print:space-y-0">
            {INVITES.map((invite) => (
              <li key={invite.audience} className="host-kit-invite border border-black/15 p-5 print:border-black print:p-4">
                <div className="flex flex-wrap items-center justify-between gap-3 print:block">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-black">{invite.audience.toUpperCase()}</p>
                  <CopyInviteButton text={invite.text} />
                </div>
                <p className="mt-3 text-base leading-7 text-[#222] print:text-[15px] print:leading-6">{invite.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 print:mt-8">
          <h2 className="border-b-2 border-black pb-2 text-2xl font-black tracking-tight text-black print:text-xl">4-Week Gospel of John session guides</h2>
          <p className="mt-3 text-base leading-7 text-[#333] print:text-[15px] print:leading-6">Each week: Read the chapter. Talk through three questions. Pray.</p>
          <div className="host-kit-weeks mt-6 space-y-6 print:space-y-0">
            {WEEKS.map((week) => (
              <article key={week.week} className="host-kit-week border border-black/15 p-5 sm:p-6 print:border-black print:p-4">
                <div className="host-kit-week-head flex flex-wrap items-baseline justify-between gap-2 border-b border-black/20 pb-3 print:block">
                  <h3 className="text-xl font-black tracking-tight text-black print:text-lg">
                    Week {week.week}: {week.title}
                  </h3>
                  <Link href={week.href} className="text-sm font-semibold text-black underline underline-offset-2 print:mt-1 print:inline-block print:no-underline">
                    Read passage →
                  </Link>
                </div>
                <div className="mt-4 print:mt-3">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-black">READ</p>
                  <p className="text-base leading-7 text-[#222] print:text-[15px] print:leading-6">Open {week.title.split(" — ")[0]} together out loud.</p>
                </div>
                <div className="mt-4 print:mt-3">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-black">TALK</p>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-base leading-7 text-[#222] print:text-[15px] print:leading-6">
                    {week.talk.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ol>
                </div>
                <div className="mt-4 print:mt-3">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-black">PRAY</p>
                  <p className="mt-1.5 text-base leading-7 text-[#222] print:text-[15px] print:leading-6">{week.pray}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 border border-black/15 bg-[#fafafa] p-6 print:hidden">
          <h2 className="text-xl font-black tracking-tight text-black">Ready for night one?</h2>
          <p className="mt-2 text-base leading-7 text-[#333]">Create your free group page or find your city landing page.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <StartGroupLink href={startHref} source="host_kit_footer" className="inline-flex h-11 items-center rounded-full bg-black px-4 text-sm font-semibold text-white">
              Start a Group
            </StartGroupLink>
            <Link href="/bible-study" className="inline-flex h-11 items-center rounded-full border border-black bg-white px-4 text-sm font-semibold text-black">
              Bible study cities
            </Link>
            <PrintHostKitButton />
          </div>
        </section>

        <footer className="mt-14 hidden border-t-2 border-black pt-6 text-center print:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BLACK_LOGO_PNG} alt="Read Talk Pray" width={96} height={96} className="mx-auto h-auto w-16 object-contain" />
          <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-black">READ. TALK. PRAY. · READTALKPRAY.COM</p>
        </footer>
      </main>

      <div className="print:hidden">
        <SiteFooter />
      </div>
    </div>
  );
}
