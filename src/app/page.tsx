import { BookOpen, Check, MessageCircle } from "lucide-react";
import { Beliefs } from "@/components/home/Beliefs";
import { GroupFinder } from "@/components/home/GroupFinder";
import { HeroVideo } from "@/components/home/HeroVideo";
import { Multiply } from "@/components/home/Multiply";
import { ChristianityCenter } from "@/components/christianity/ChristianityCenter";
import { publishedChristianityArticles, searchIndexFromArticles } from "@/lib/seo/content";
import { StartGuide } from "@/components/home/StartGuide";
import { WorldGlobe } from "@/components/home/WorldGlobe";
import { HERO_IMAGE } from "@/lib/demo/data";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { demoGroups } from "@/lib/groups/demo";
import { listApprovedGroups } from "@/lib/groups/queries";
import { publicMetadata, SITE } from "@/lib/groups/seo";
import { groupPublicPath } from "@/lib/groups/slug";
import { cityState, placeLabel } from "@/lib/groups/types";
import Link from "next/link";

export const revalidate = 120;

export const metadata = publicMetadata({
  title: "Bible Groups Near You",
  description: "Find a Bible group near you. Read the Bible, talk about it, and pray together. A simple church gathering for anyone who wants to follow Jesus.",
  path: "",
});

const STEPS = [
  { title: "Read", body: "Read the Bible together.", icon: BookOpen },
  { title: "Talk", body: "Discuss what it means.", icon: MessageCircle },
  { title: "Pray", body: "Pray and take a next step.", icon: PrayIcon },
] as const;

const PROMISES = ["No Donations", "No Paid Staff", "No Judgement", "Only the Bible"];

export default async function HomePage() {
  const realGroups = await listApprovedGroups();
  const groups = [...realGroups, ...(await demoGroups())];
  const places = globePlaces(realGroups);
  const questions = searchIndexFromArticles(await publishedChristianityArticles());

  const directory = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Read Talk Pray",
        url: `${SITE}/`,
        description: "A network of locally led Bible groups. Read the Bible, talk about it, and pray together.",
      },
      {
        "@type": "ItemList",
        name: "Bible groups",
        itemListElement: realGroups.map((group, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${group.name} in ${cityState(group)}`,
          url: `${SITE}${groupPublicPath(group)}`,
        })),
      },
    ],
  };

  return (
    <div className="overflow-x-clip bg-[#eef3fb] text-[#111]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(directory) }} />
      <SiteHeader activeHref="/#groups" />
      <section
        className="relative isolate overflow-hidden bg-cover bg-center bg-no-repeat text-white"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-[#041433]/25" />
        <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:py-20">
          <div>
            <h1 className="max-w-[12ch] text-[2.7rem] leading-[0.95] font-semibold tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Read. Talk. Pray.
            </h1>
            <p className="mt-5 max-w-md text-lg text-white/85 sm:text-2xl">Discover Jesus together.</p>
            <ul className="mt-8 grid max-w-xl grid-cols-3 gap-2 sm:mt-10">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className={`px-1 text-center text-white sm:px-4 ${index < STEPS.length - 1 ? "border-r border-white/25" : ""}`}
                  >
                    <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-white/15 text-white">
                      <Icon />
                    </span>
                    <span className="mt-2 block text-sm font-semibold tracking-wide uppercase sm:mt-3 sm:text-base">{step.title}</span>
                    <span className="mt-1 block text-[11px] leading-snug text-white/80 sm:text-sm">{step.body}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <HeroVideo />
        </div>
      </section>

      <section className="bg-[linear-gradient(100deg,#1565d8_0%,#3d9bff_46%,#1a6fe0_100%)] px-5 py-5 text-center text-white sm:py-6">
        <p className="mx-auto max-w-4xl text-lg font-semibold tracking-tight sm:text-2xl">
          A Bible Reading Church That's Bigger Than a Building.
        </p>
        <ul className="mx-auto mt-3 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium sm:text-base">
          {PROMISES.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <Check size={16} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <GroupFinder groups={groups} />
      {realGroups.length ? <GroupDirectory groups={realGroups} /> : null}

      <StartGuide />

      <section className="bg-white px-5 py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-4 lg:grid-cols-3">
          <div className="rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">FREE ONLINE COURSE</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">12-Lesson Bible Study Course</h2>
            <p className="mt-2 text-base leading-7 text-[#52627a]">
              A free, self-paced path through Jesus, the gospel, prayer, and hope—built on Read · Talk · Pray.
            </p>
            <Link href="/bible-study/course" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
              Start the free course
            </Link>
          </div>
          <div className="rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">LIFE HELP</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Biblical Help for Real Life</h2>
            <p className="mt-2 text-base leading-7 text-[#52627a]">
              Scripture-first guides for anxiety, grief, family, purpose, and hard seasons—with a prayer you can pray today.
            </p>
            <Link href="/help" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
              Explore Life Help
            </Link>
          </div>
          <div className="rounded-[32px] border border-[#d5deea] bg-gradient-to-br from-[#f4f8ff] via-white to-[#eef6ff] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1976F3]">PRAYERS</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Prayers for Everyday Life</h2>
            <p className="mt-2 text-base leading-7 text-[#52627a]">
              Morning, healing, family, and guidance prayers you can pray now—with Scripture and simple next steps.
            </p>
            <Link href="/prayers" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#1976F3] px-6 text-sm font-semibold text-white">
              Browse prayers
            </Link>
          </div>
        </div>
      </section>

      <ChristianityCenter heading="h2" library={false} articles={questions} />
      <Multiply />
      <WorldGlobe places={places} />
      <Beliefs />
      <SiteFooter />
    </div>
  );
}

function GroupDirectory({ groups }: { groups: Awaited<ReturnType<typeof listApprovedGroups>> }) {
  return (
    <section className="mx-auto max-w-[1120px] px-5 py-8" aria-labelledby="group-directory">
      <h2 id="group-directory" className="text-xl font-semibold tracking-tight text-[#142033]">Bible groups by city</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {groups.map((group) => (
          <li key={group.id}>
            <Link href={groupPublicPath(group)} className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#142033] shadow-sm">
              {group.name} in {cityState(group)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function globePlaces(groups: Awaited<ReturnType<typeof listApprovedGroups>>) {
  const seen = new Set<string>();
  return groups.flatMap((group) => {
    const name = placeLabel(group);
    if (seen.has(name)) return [];
    seen.add(name);
    return [{ name, lat: group.latitude, lon: group.longitude, label: "Meeting together" }];
  });
}

function PrayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9.2 11.2V6.2a1.3 1.3 0 0 1 2.6 0" />
      <path d="M12 9.2V4.6a1.3 1.3 0 0 1 2.6 0V13" />
      <path d="M14.6 12.2V7.4a1.3 1.3 0 0 1 2.6.1v5.8c0 3.5-2.3 6.3-5.2 7.4-3-.9-5.4-3.8-5.4-7.4V8.4a1.3 1.3 0 0 1 2.6 0v2.8" />
    </svg>
  );
}
