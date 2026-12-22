export type TestamentId = "old" | "new";

export type TestamentGroup = {
  id: TestamentId;
  name: string;
  description: string;
};

export type PersonVerse = {
  reference: string;
  takeaway: string;
};

export type BiblePerson = {
  slug: string;
  name: string;
  title: string;
  testament: TestamentId;
  role: string;
  keyBooks: string[];
  keyVerses: PersonVerse[];
  answerSummary: string;
  story: string[];
  read: string;
  talk: string;
  pray: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
};
