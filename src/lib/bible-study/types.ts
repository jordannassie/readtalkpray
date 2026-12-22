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

export type WorldCountryRecord = {
  name: string;
  slug: string;
  code: string;
  continent: string;
};

export type WorldCityRecord = {
  name: string;
  slug: string;
  countryName: string;
  countrySlug: string;
  countryCode: string;
  metro: string;
  latitude: number;
  longitude: number;
  population: number;
};

export type WorldCityRef = {
  name: string;
  slug: string;
  countryName: string;
  countrySlug: string;
  countryCode: string;
  metro: string;
};

/** Unified search hit for the hub search box (US or global). */
export type PlaceSearchHit =
  | { kind: "us"; city: UsCityRef; href: string; label: string; secondary: string }
  | { kind: "world"; city: WorldCityRef; href: string; label: string; secondary: string };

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
