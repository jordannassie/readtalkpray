import type { ContentCta } from "./types";

export type TopicPillar = {
  slug: string;
  name: string;
  description: string;
  keywords: string[];
};

export const TOPIC_PILLARS: readonly TopicPillar[] = [
  {
    slug: "jesus-christ",
    name: "Jesus Christ",
    description: "Who Jesus is, what he taught, why he died, and why he rose again.",
    keywords: ["who is jesus", "is jesus god", "why did jesus die", "resurrection"],
  },
  {
    slug: "salvation",
    name: "Salvation",
    description: "The gospel, grace, repentance, faith, and how to be saved.",
    keywords: ["how to be saved", "what is the gospel", "grace", "forgiveness"],
  },
  {
    slug: "god-holy-spirit",
    name: "God and the Holy Spirit",
    description: "Who God is, the Trinity, and the work of the Holy Spirit.",
    keywords: ["who is god", "trinity", "holy spirit", "is god real"],
  },
  {
    slug: "the-bible",
    name: "The Bible",
    description: "What the Bible is, why it can be trusted, and how to read it.",
    keywords: ["how to read the bible", "who wrote the bible", "is the bible true"],
  },
  {
    slug: "prayer",
    name: "Prayer",
    description: "How to pray, whether God hears, and what to do when answers are slow.",
    keywords: ["how to pray", "does god answer prayer", "the lord's prayer"],
  },
  {
    slug: "bible-study-groups",
    name: "Bible Study Groups",
    description: "How to find, join, start, and lead a small Bible group.",
    keywords: ["bible study", "bible study near me", "small group bible study", "start a bible study"],
  },
  {
    slug: "finding-a-church",
    name: "Finding a Church",
    description: "What the church is and how to find a healthy one near you.",
    keywords: ["find a church", "what is the church", "what to look for in a church"],
  },
  {
    slug: "christian-living",
    name: "Christian Living",
    description: "Following Jesus day by day: purpose, hope, forgiveness, and obedience.",
    keywords: ["how to follow jesus", "christian growth", "purpose", "temptation"],
  },
  {
    slug: "apologetics",
    name: "Apologetics",
    description: "Honest answers to hard questions about faith, evidence, and suffering.",
    keywords: ["evidence for the resurrection", "why does god allow suffering", "faith and science"],
  },
  {
    slug: "end-times-eternity",
    name: "End Times and Eternity",
    description: "Heaven, hell, judgment, resurrection, and the return of Jesus.",
    keywords: ["what happens after death", "what is heaven", "second coming"],
  },
  {
    slug: "new-christians",
    name: "New Christians",
    description: "First steps after trusting Jesus, including baptism and daily habits.",
    keywords: ["new christian", "get baptized", "born again", "first steps"],
  },
  {
    slug: "relationships-family",
    name: "Relationships and Family",
    description: "Marriage, parenting, friendship, and forgiveness through Scripture.",
    keywords: ["bible on marriage", "christian parenting", "friendship", "conflict"],
  },
];

export function getTopicPillar(slug: string) {
  return TOPIC_PILLARS.find((topic) => topic.slug === slug);
}

const LEGACY_TOPICS: Record<string, string> = {
  Jesus: "jesus-christ",
  Salvation: "salvation",
  Baptism: "new-christians",
  Bible: "the-bible",
  Prayer: "prayer",
  "Christian Living": "christian-living",
  "Bible Groups": "bible-study-groups",
};

// Seed questions that fit a newer pillar better than their original topic label.
const SEED_TOPIC_OVERRIDES: Record<string, string> = {
  "what-is-the-church": "finding-a-church",
  "what-happens-after-we-die": "end-times-eternity",
  "why-does-god-allow-suffering": "apologetics",
  "is-the-bible-trustworthy": "apologetics",
  "how-can-i-find-community": "finding-a-church",
};

export function topicSlugForSeed(slug: string, legacyTopic: string) {
  return SEED_TOPIC_OVERRIDES[slug] ?? LEGACY_TOPICS[legacyTopic] ?? "christian-living";
}

const BLOG_CATEGORY_TOPICS: Record<string, string> = {
  Prayer: "prayer",
  "Reading the Bible": "the-bible",
  "Faith Questions": "apologetics",
  "Bible Study for Couples": "relationships-family",
};

export function topicSlugForBlogCategory(category: string) {
  return BLOG_CATEGORY_TOPICS[category] ?? "bible-study-groups";
}

const TOPIC_CTAS: Record<string, ContentCta> = {
  "the-bible": { label: "Read the Bible", href: "/app/bible/john/1" },
  prayer: { label: "Read the Bible", href: "/app/bible/matthew/6" },
  "jesus-christ": { label: "Read the Gospel of John", href: "/app/bible/john/1" },
};

export function ctaForTopic(topicSlug: string | null): ContentCta {
  return (topicSlug && TOPIC_CTAS[topicSlug]) || { label: "Find a Bible Group", href: "/#groups" };
}
