export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  category: string;
  dateModified?: string;
};

export type BlogFaq = { question: string; answer: string };

export type BlogPost = BlogFrontmatter & {
  slug: string;
  body: string;
  html: string;
  faqs: BlogFaq[];
  wordCount: number;
  readingMinutes: number;
};
