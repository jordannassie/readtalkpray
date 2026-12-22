export type CourseScripture = {
  reference: string; // e.g. "John 1:1-14" — must parse via scriptureHref style book+chapter
  label?: string;
};

export type CourseLesson = {
  slug: string;
  number: number; // 1-12
  title: string;
  description: string; // 1 sentence for hub cards
  estimatedMinutes: number; // 10-15
  scriptureFocus: string; // short label e.g. "John 1, Colossians 1"
  answerSummary: string; // AEO/GEO direct answer, 2-4 sentences
  scriptures: CourseScripture[]; // 3-4 passages
  teaching: string[]; // 4-7 paragraphs totaling ~500-800 words warm orthodox Jesus-centered teaching
  talkQuestions: string[]; // 3-4 reflection questions
  prayer: string; // short guided prayer
  faqs: { question: string; answer: string }[]; // 2-3 FAQs for JSON-LD
};
