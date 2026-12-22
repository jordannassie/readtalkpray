export type VerseRef = {
  bookSlug: string;
  chapter: number;
  verse: number;
  endVerse?: number;
};

export type VerseTopic = {
  slug: string;
  name: string;
  title: string;
  answerSummary: string;
  relatedChristianitySlugs: string[];
  relatedTopicHubs: string[];
  verses: VerseRef[];
  reflection: { read: string; talk: string; pray: string };
  faqs: { question: string; answer: string }[];
};
