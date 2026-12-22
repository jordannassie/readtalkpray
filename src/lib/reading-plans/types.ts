export type ReadingPassage = {
  bookSlug: string;
  chapter: number;
  label: string;
};

export type ReadingDay = {
  day: number;
  title: string;
  passages: ReadingPassage[];
};

export type ReadingPlan = {
  slug: string;
  title: string;
  shortTitle: string;
  durationLabel: string;
  dayCount: number;
  description: string;
  answerSummary: string;
  focus: string;
  faqs: { question: string; answer: string }[];
  howToSteps: { name: string; text: string }[];
  days: ReadingDay[];
};
