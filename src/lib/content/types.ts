export const ARTICLE_STATUSES = ["draft", "pending", "published", "archived"] as const;
export type ArticleStatus = (typeof ARTICLE_STATUSES)[number];

export const CALENDAR_STATUSES = ["queued", "generating", "pending", "published", "failed", "skipped"] as const;
export type CalendarStatus = (typeof CALENDAR_STATUSES)[number];

export type ContentType = "christianity" | "blog";

export type ContentSection = { heading: string; paragraphs: string[] };
export type ContentFaq = { question: string; answer: string };
export type ContentCta = { label: string; href: string };

export type ContentTopicRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  locale: string;
  created_at: string;
  updated_at: string;
};

export type ContentArticleRow = {
  id: string;
  slug: string;
  title: string;
  topic_slug: string | null;
  keywords: string[] | null;
  answer_summary: string | null;
  intro: string | null;
  body_markdown: string | null;
  sections: ContentSection[] | null;
  references: string[] | null;
  faq: ContentFaq[] | null;
  status: ArticleStatus;
  content_type: ContentType;
  locale: string;
  author: string | null;
  image_url: string | null;
  cta: ContentCta | null;
  published_at: string | null;
  updated_at: string;
  created_at: string;
  source: string;
};

export type ContentLinkRow = {
  id: string;
  from_slug: string;
  to_slug: string;
  link_type: string;
  locale: string;
  created_at: string;
};

export type ContentCalendarRow = {
  id: string;
  slug: string;
  title: string;
  primary_keyword: string | null;
  category: string | null;
  content_type: ContentType;
  topic_slug: string | null;
  priority: number;
  status: CalendarStatus;
  notes: string | null;
  locale: string;
  scheduled_for: string | null;
  created_at: string;
  updated_at: string;
};

export type ContentGenerationLogRow = {
  id: string;
  calendar_id: string | null;
  slug: string;
  model: string | null;
  status: string;
  attempt: number;
  error: string | null;
  quality_notes: string | null;
  payload: unknown;
  locale: string;
  created_at: string;
};

export type ContentSettingsRow = {
  id: number;
  auto_publish: boolean;
  model: string;
  locale: string;
  updated_at: string;
};

/** One published article, whether it ships in the repo (seed) or lives in Supabase. */
export type ContentArticle = {
  slug: string;
  title: string;
  contentType: ContentType;
  topicSlug: string | null;
  keywords: string[];
  answerSummary: string;
  intro: string;
  /** Markdown body. Null for the TypeScript seed questions, which use sections or paragraphs. */
  bodyMarkdown: string | null;
  sections: ContentSection[];
  /** Flat body for seed questions that have no sections. */
  paragraphs: string[];
  references: string[];
  faq: ContentFaq[];
  cta: ContentCta | null;
  author: string;
  imageUrl: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
  locale: string;
  source: string;
};
