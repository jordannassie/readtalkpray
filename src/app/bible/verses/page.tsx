import type { Metadata } from "next";
import Link from "next/link";
import { BibleCta } from "@/components/bible/BibleCta";
import { Breadcrumbs } from "@/components/bible/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { VERSE_TOPICS, VERSE_TOPICS_HUB_PATH, verseTopicPath } from "@/lib/bible/verse-topics";
import { publicMetadata } from "@/lib/groups/seo";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd, jsonLdGraph, jsonLdScript } from "@/lib/seo/jsonld";

const title = "Bible Verses About Topics People Search";
const description =
  "Find curated World English Bible verses about anxiety, hope, forgiveness, love, prayer, and more—with Read · Talk · Pray prompts for your Bible group.";
const crumbs = [
  { name: "Bible", path: "/bible" },
  { name: "Verses by topic", path: VERSE_TOPICS_HUB_PATH },
];

export const metadata: Metadata = publicMetadata({ title, description, path: VERSE_TOPICS_HUB_PATH });

export default function BibleVersesHubPage() {
  const schema = jsonLdGraph(
    collectionPageJsonLd({
      name: title,
      description,
      path: VERSE_TOPICS_HUB_PATH,
      items: VERSE_TOPICS.map((topic) => ({ name: topic.title, path: verseTopicPath(topic.slug) })),
    }),
    faqPageJsonLd([
      {
        question: "What translation are these Bible verses from?",
        answer:
          "Every verse is from the World English Bible (WEB), a modern English translation in the public domain. You can read the full chapter on this site.",
      },
      {
        question: "How should I use these topic pages?",
        answer:
          "Read the short answer, look up the verses in context, then use the Read · Talk · Pray prompts with a friend or Bible group.",
      },
      {
        question: "Can I start a Bible group around a topic?",
        answer:
          "Yes. Pick a topic, read the linked chapters together, talk about what you see, and pray. Find a group near you or start one with a few friends.",
      },
    ]),
    breadcrumbJsonLd(crumbs),
  );

  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteHeader activeHref="/bible" />
      <main className="mx-auto max-w-[1080px] px-5 py-10 sm:py-12">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Bible verses about…</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[#334155]">
          Short, searchable hubs for the topics people ask about most. Each page gathers public-domain WEB verses, a direct answer, and simple prompts to read, talk, and pray together.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VERSE_TOPICS.map((topic) => (
            <li key={topic.slug}>
              <Link
                href={verseTopicPath(topic.slug)}
                className="block h-full rounded-3xl border border-[#d5deea] px-5 py-4 transition hover:border-[#1976F3] hover:bg-[#f8fafc]"
              >
                <h2 className="text-lg font-semibold tracking-tight">{topic.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#52627a]">{topic.answerSummary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-base text-[#52627a]">
          Prefer to read straight through? Start with{" "}
          <Link href="/bible/john/1" className="font-semibold text-[#1976F3] hover:underline">
            John 1
          </Link>{" "}
          or browse{" "}
          <Link href="/bible" className="font-semibold text-[#1976F3] hover:underline">
            all 66 books
          </Link>
          .
        </p>
        <BibleCta />
      </main>
      <SiteFooter />
    </div>
  );
}
