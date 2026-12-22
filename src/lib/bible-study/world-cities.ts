import { WORLD_CITIES, WORLD_COUNTRIES } from "./world-cities-data";
import type { PlaceSearchHit, UsCityRef, WorldCityRecord, WorldCityRef, WorldCountryRecord } from "./types";
import { cityPath, featuredCities, searchCities as searchUsCities } from "./cities";

const EARTH_KM = 6371;

function toRef(city: WorldCityRecord): WorldCityRef {
  return {
    name: city.name,
    slug: city.slug,
    countryName: city.countryName,
    countrySlug: city.countrySlug,
    countryCode: city.countryCode,
    metro: city.metro,
  };
}

function haversineKm(a: WorldCityRecord, b: WorldCityRecord) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function listWorldCountries(): readonly WorldCountryRecord[] {
  return WORLD_COUNTRIES;
}

export function getWorldCountry(countrySlug: string): WorldCountryRecord | null {
  return WORLD_COUNTRIES.find((country) => country.slug === countrySlug) ?? null;
}

export function listWorldCities(): readonly WorldCityRecord[] {
  return WORLD_CITIES;
}

export function citiesInCountry(countrySlug: string): WorldCityRecord[] {
  return WORLD_CITIES.filter((city) => city.countrySlug === countrySlug).sort(
    (a, b) => b.population - a.population || a.name.localeCompare(b.name),
  );
}

export function getWorldCity(countrySlug: string, citySlug: string): WorldCityRecord | null {
  return WORLD_CITIES.find((city) => city.countrySlug === countrySlug && city.slug === citySlug) ?? null;
}

export function worldCityPath(city: Pick<WorldCityRef, "countrySlug" | "slug">) {
  return `/bible-study/world/${city.countrySlug}/${city.slug}`;
}

export function worldCountryPath(countrySlug: string) {
  return `/bible-study/world/${countrySlug}`;
}

export function worldPlaceLabel(city: Pick<WorldCityRef, "name" | "countryName">) {
  return `${city.name}, ${city.countryName}`;
}

export function featuredWorldCities(limit = 24): WorldCityRecord[] {
  return [...WORLD_CITIES].sort((a, b) => b.population - a.population).slice(0, limit);
}

export function nearbyWorldCities(city: WorldCityRecord, limit = 8): WorldCityRef[] {
  return WORLD_CITIES.filter((other) => other.countrySlug === city.countrySlug)
    .filter((other) => other.slug !== city.slug)
    .map((other) => ({ city: other, distance: haversineKm(city, other) }))
    .sort((a, b) => a.distance - b.distance || b.city.population - a.city.population)
    .slice(0, limit)
    .map((item) => toRef(item.city));
}

export function searchWorldCities(query: string, limit = 20): WorldCityRef[] {
  const normalized = query.trim().toLowerCase().replace(/,/g, " ").replace(/\s+/g, " ");
  if (!normalized) return [];
  const tokens = normalized.split(" ").filter(Boolean);
  const scored = WORLD_CITIES.map((city) => {
    const haystack = `${city.name} ${city.countryCode} ${city.countryName} ${city.metro}`.toLowerCase();
    if (!tokens.every((token) => haystack.includes(token))) return null;
    const name = city.name.toLowerCase();
    const starts = name.startsWith(tokens[0] ?? "") ? 0 : 1;
    const exact = name === tokens[0] ? 0 : 1;
    return { city, score: exact * 1000 + starts * 100 - Math.min(city.population / 100000, 50) };
  }).filter((item): item is { city: WorldCityRecord; score: number } => Boolean(item));
  return scored
    .sort((a, b) => a.score - b.score || b.city.population - a.city.population)
    .slice(0, limit)
    .map((item) => toRef(item.city));
}

export function worldStartGroupHref(city?: Pick<WorldCityRef, "name" | "countryName"> | null) {
  if (!city) return "/signup?next=/app/start";
  const next = `/app/start?city=${encodeURIComponent(city.name)}&country=${encodeURIComponent(city.countryName)}`;
  return `/signup?next=${encodeURIComponent(next)}`;
}

export function worldCityFaqs(city: WorldCityRef) {
  const place = worldPlaceLabel(city);
  return [
    {
      question: `How do I start a Bible study in ${place}?`,
      answer: `Click “Start a Group in ${place}” to create your free Read Talk Pray account, or send Jordan a short note with the form on this page. Most hosts are ready for night one in about two minutes—no curriculum to buy and no building required.`,
    },
    {
      question: `What is a Read Talk Pray Bible study group?`,
      answer: `It is a simple gathering: read one Bible chapter together, talk through a few honest questions, and pray. Groups often meet in homes, coffee shops, campuses, or workplaces for about an hour.`,
    },
    {
      question: `Do I need to be a pastor to host in ${city.name}?`,
      answer: `No. Ordinary believers host Read Talk Pray groups. Approved volunteer leaders agree to our Statement of Faith and Leader Commitments, and we personally help you get started.`,
    },
    {
      question: `Is there a cost to start a group in ${place}?`,
      answer: `No. There is no membership fee, no mandatory donations, and no paid local staff requirement. You can gather around a table with an open Bible.`,
    },
    {
      question: `What if there is not a group in ${city.name} yet?`,
      answer: `You can be the first host. Many cities begin with one table of friends. Use the contact form so Jordan can cheer you on, or start a group yourself in a couple of minutes.`,
    },
  ];
}

function usHit(city: UsCityRef): PlaceSearchHit {
  return {
    kind: "us",
    city,
    href: cityPath(city),
    label: `${city.name}, ${city.stateAbbr}`,
    secondary: city.metro,
  };
}

function worldHit(city: WorldCityRef): PlaceSearchHit {
  return {
    kind: "world",
    city,
    href: worldCityPath(city),
    label: worldPlaceLabel(city),
    secondary: city.metro,
  };
}

/** Search both U.S. and global cities from one box. */
export function searchAllPlaces(query: string, limit = 12): PlaceSearchHit[] {
  const normalized = query.trim();
  if (!normalized) return [];
  const us = searchUsCities(normalized, limit).map(usHit);
  const world = searchWorldCities(normalized, limit).map(worldHit);
  const merged = [...us, ...world];
  const score = (hit: PlaceSearchHit) => {
    const name = hit.city.name.toLowerCase();
    const q = normalized.toLowerCase().split(/[\s,]+/)[0] ?? "";
    const exact = name === q ? 0 : 1;
    const starts = name.startsWith(q) ? 0 : 1;
    const pop = "population" in hit.city ? 0 : hit.kind === "us" ? 1 : 0;
    return exact * 1000 + starts * 100 + pop;
  };
  // Prefer exact/starts-with matches, then keep a mix of US + world.
  return merged
    .sort((a, b) => score(a) - score(b) || a.label.localeCompare(b.label))
    .slice(0, limit);
}

export function featuredPlaceHits(limit = 8): PlaceSearchHit[] {
  const half = Math.ceil(limit / 2);
  const us = featuredCities(half).map((city) =>
    usHit({
      name: city.name,
      slug: city.slug,
      stateName: city.stateName,
      stateAbbr: city.stateAbbr,
      stateSlug: city.stateSlug,
      metro: city.metro,
    }),
  );
  const world = featuredWorldCities(half).map((city) => worldHit(toRef(city)));
  const mixed: PlaceSearchHit[] = [];
  for (let i = 0; i < half; i += 1) {
    if (us[i]) mixed.push(us[i]!);
    if (world[i]) mixed.push(world[i]!);
  }
  return mixed.slice(0, limit);
}
