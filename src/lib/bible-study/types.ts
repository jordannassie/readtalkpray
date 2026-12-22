export type UsStateRecord = {
  name: string;
  abbr: string;
  slug: string;
};

export type UsCityRecord = {
  name: string;
  slug: string;
  stateName: string;
  stateAbbr: string;
  stateSlug: string;
  metro: string;
  latitude: number;
  longitude: number;
  population: number;
};

export type UsCityRef = {
  name: string;
  slug: string;
  stateName: string;
  stateAbbr: string;
  stateSlug: string;
  metro: string;
};

export const GROUP_FORMATS = [
  "Home",
  "Coffee Shop",
  "Young Adults",
  "Men's",
  "Women's",
  "Couples",
  "Campus",
  "Workplace",
] as const;

export type GroupFormat = (typeof GROUP_FORMATS)[number];

export const JORDAN_PHOTO =
  "https://tojzjrtrjyzsqtrdybdl.supabase.co/storage/v1/object/public/STORAGE/images/jordan%202.jpg";

export const JORDAN_CONTACT_EMAIL = "jordannassie@gmail.com";
