import { US_CITIES, US_STATES } from "./cities-data";
import type { UsCityRecord, UsCityRef, UsStateRecord } from "./types";

const EARTH_KM = 6371;

function toRef(city: UsCityRecord): UsCityRef {
  return {
    name: city.name,
    slug: city.slug,
    stateName: city.stateName,
    stateAbbr: city.stateAbbr,
    stateSlug: city.stateSlug,
    metro: city.metro,
  };
}

function haversineKm(a: UsCityRecord, b: UsCityRecord) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function listStates(): readonly UsStateRecord[] {
  return US_STATES;
}

export function getState(stateSlug: string): UsStateRecord | null {
  return US_STATES.find((state) => state.slug === stateSlug) ?? null;
}

export function listCities(): readonly UsCityRecord[] {
  return US_CITIES;
}

export function citiesInState(stateSlug: string): UsCityRecord[] {
  return US_CITIES.filter((city) => city.stateSlug === stateSlug).sort((a, b) => b.population - a.population || a.name.localeCompare(b.name));
}

export function getCity(stateSlug: string, citySlug: string): UsCityRecord | null {
  return US_CITIES.find((city) => city.stateSlug === stateSlug && city.slug === citySlug) ?? null;
}

export function cityPath(city: Pick<UsCityRef, "stateSlug" | "slug">) {
  return `/bible-study/${city.stateSlug}/${city.slug}`;
}

export function statePath(stateSlug: string) {
  return `/bible-study/${stateSlug}`;
}

export function placeLabel(city: Pick<UsCityRef, "name" | "stateAbbr">) {
  return `${city.name}, ${city.stateAbbr}`;
}

export function featuredCities(limit = 24): UsCityRecord[] {
  return [...US_CITIES].sort((a, b) => b.population - a.population).slice(0, limit);
}

export function nearbyCities(city: UsCityRecord, limit = 8): UsCityRef[] {
  return US_CITIES
    .filter((other) => !(other.stateSlug === city.stateSlug && other.slug === city.slug))
    .map((other) => ({ city: other, distance: haversineKm(city, other) }))
    .sort((a, b) => a.distance - b.distance || b.city.population - a.city.population)
    .slice(0, limit)
    .map((item) => toRef(item.city));
}

export function searchCities(query: string, limit = 20): UsCityRef[] {
  const normalized = query.trim().toLowerCase().replace(/,/g, " ").replace(/\s+/g, " ");
  if (!normalized) return [];
  const tokens = normalized.split(" ").filter(Boolean);
  const scored = US_CITIES.map((city) => {
    const haystack = `${city.name} ${city.stateAbbr} ${city.stateName} ${city.metro}`.toLowerCase();
    if (!tokens.every((token) => haystack.includes(token))) return null;
    const name = city.name.toLowerCase();
    const starts = name.startsWith(tokens[0] ?? "") ? 0 : 1;
    const exact = name === tokens[0] ? 0 : 1;
    return { city, score: exact * 1000 + starts * 100 - Math.min(city.population / 100000, 50) };
  }).filter((item): item is { city: UsCityRecord; score: number } => Boolean(item));
  return scored
    .sort((a, b) => a.score - b.score || b.city.population - a.city.population)
    .slice(0, limit)
    .map((item) => toRef(item.city));
}

export function startGroupHref(city?: Pick<UsCityRef, "name" | "stateAbbr"> | null) {
  if (!city) return "/signup?next=/app/start";
  const next = `/app/start?city=${encodeURIComponent(city.name)}&state=${encodeURIComponent(city.stateAbbr)}&country=${encodeURIComponent("United States")}`;
  return `/signup?next=${encodeURIComponent(next)}`;
}

export function cityFaqs(city: UsCityRef) {
  const place = placeLabel(city);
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

export function normalizeCityParam(value: string | null | undefined) {
  if (!value) return "";
  const trimmed = value.trim().slice(0, 80);
  if (!/^[\p{L}\p{N} .'-]+$/u.test(trimmed)) return "";
  return trimmed;
}

export function normalizeStateParam(value: string | null | undefined) {
  if (!value) return "";
  const trimmed = value.trim().slice(0, 40);
  if (/^[A-Za-z]{2}$/.test(trimmed)) return trimmed.toUpperCase();
  if (!/^[\p{L}\p{N} .'-]+$/u.test(trimmed)) return "";
  return trimmed;
}
