export const TOPIC_PILLARS = [
  { slug: "jesus-christ", label: "Jesus Christ" },
  { slug: "salvation", label: "Salvation" },
  { slug: "god-holy-spirit", label: "God & the Holy Spirit" },
  { slug: "the-bible", label: "The Bible" },
  { slug: "prayer", label: "Prayer" },
  { slug: "bible-study-groups", label: "Bible Study & Groups" },
  { slug: "finding-a-church", label: "Finding a Church" },
  { slug: "christian-living", label: "Christian Living" },
  { slug: "apologetics", label: "Apologetics" },
  { slug: "end-times-eternity", label: "End Times & Eternity" },
  { slug: "new-christians", label: "New Christians" },
  { slug: "relationships-family", label: "Relationships & Family" },
] as const;

export type TopicSlug = (typeof TOPIC_PILLARS)[number]["slug"];

export type ChristianityTopic = (typeof TOPIC_PILLARS)[number]["label"];

export const DEFAULT_AUTHOR = "Read Talk Pray Editorial";

export type ChristianitySection = { heading: string; paragraphs: string[] };

export type ChristianityFaq = { question: string; answer: string };

export type ChristianityArticle = {
  slug: string;
  title: string;
  topic: ChristianityTopic;
  topicSlug: TopicSlug;
  keywords: string[];
  intro: string;
  /** 40 to 60 words that answer the title directly, for featured snippets and answer engines. */
  answerSummary: string;
  faq: ChristianityFaq[];
  references: string[];
  paragraphs: string[];
  image?: string;
  sections?: ChristianitySection[];
  cta?: { label: string; href: string };
  author?: string;
  /** YYYY-MM-DD */
  publishedAt?: string;
  /** YYYY-MM-DD */
  updatedAt?: string;
};
