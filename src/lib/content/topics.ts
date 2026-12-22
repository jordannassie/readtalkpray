import { TOPIC_PILLARS as PILLARS, type TopicSlug } from "../christianity/types";
import { getTopicHub } from "../seo/topics";
import type { ContentCta } from "./types";

export type TopicPillar = {
  slug: TopicSlug;
  name: string;
  description: string;
  keywords: string[];
};

const KEYWORDS: Record<TopicSlug, string[]> = {
  "jesus-christ": ["who is jesus", "is jesus god", "why did jesus die", "resurrection"],
  "salvation": ["how to be saved", "what is the gospel", "grace", "forgiveness"],
  "god-holy-spirit": ["who is god", "trinity", "holy spirit", "is god real"],
  "the-bible": ["how to read the bible", "who wrote the bible", "is the bible true"],
  "prayer": ["how to pray", "does god answer prayer", "the lord's prayer"],
  "bible-study-groups": ["bible study", "bible study near me", "small group bible study", "start a bible study"],
  "finding-a-church": ["find a church", "what is the church", "what to look for in a church"],
  "christian-living": ["how to follow jesus", "christian growth", "purpose", "temptation"],
  "apologetics": ["evidence for the resurrection", "why does god allow suffering", "faith and science"],
  "end-times-eternity": ["what happens after death", "what is heaven", "second coming"],
  "new-christians": ["new christian", "get baptized", "born again", "first steps"],
  "relationships-family": ["bible on marriage", "christian parenting", "friendship", "conflict"],
};

export const TOPIC_PILLARS: readonly TopicPillar[] = PILLARS.map(({ slug, label }) => ({
  slug,
  name: label,
  description: getTopicHub(slug)?.description ?? "",
  keywords: KEYWORDS[slug],
}));

export function getTopicPillar(slug: string) {
  return TOPIC_PILLARS.find((topic) => topic.slug === slug);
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
