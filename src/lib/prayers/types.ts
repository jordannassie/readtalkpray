export type PrayerCategoryId =
  | "daily-rhythms"
  | "peace-healing"
  | "relationships-family"
  | "guidance-faith";

export type PrayerCategory = {
  id: PrayerCategoryId;
  name: string;
  description: string;
};

export type PrayerVerse = {
  reference: string;
  takeaway: string;
};

export type PrayerGuide = {
  slug: string;
  name: string;
  title: string;
  category: PrayerCategoryId;
  /** ~30-second ready-to-pray text for AEO/GEO speakable answer */
  shortPrayer: string;
  /** Warmer ~2-minute heartfelt prayer */
  deepPrayer: string;
  verses: PrayerVerse[];
  read: string;
  talk: string;
  pray: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  /** Optional matching Life Help topic slug at /help/[slug] */
  helpSlug?: string;
};
