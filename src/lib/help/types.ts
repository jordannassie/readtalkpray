export type HelpCategoryId =
  | "emotional-mental"
  | "relationships-family"
  | "faith-purpose"
  | "hard-seasons";

export type HelpCategory = {
  id: HelpCategoryId;
  name: string;
  description: string;
};

export type HelpVerse = {
  reference: string; // e.g. "Philippians 4:6-7"
  takeaway: string; // plain-English takeaway
};

export type HelpTopic = {
  slug: string;
  name: string; // short display name
  title: string; // page H1 / SEO title
  category: HelpCategoryId;
  answerSummary: string; // compassionate AEO/GEO direct answer
  verses: HelpVerse[]; // 5-6 verses
  read: string; // Read step guidance
  talk: string; // Talk step — reflection prompt
  pray: string; // Pray step guidance
  writtenPrayer: string; // short prayer they can pray now
  faqs: { question: string; answer: string }[]; // 3-4 FAQs
  relatedSlugs: string[]; // 3-4 related help topic slugs
  crisisNote?: boolean; // true for depression, trauma-and-recovery, addiction
};
