import assert from "node:assert/strict";
import test from "node:test";
import {
  citiesInCountry,
  featuredWorldCities,
  getWorldCity,
  getWorldCountry,
  listWorldCities,
  listWorldCountries,
  nearbyWorldCities,
  searchAllPlaces,
  searchWorldCities,
  worldCityPath,
  worldCountryPath,
  worldPlaceLabel,
  worldStartGroupHref,
} from "./world-cities";
import { WORLD_CITIES } from "./world-cities-data";

test("covers many countries with unique world city paths", () => {
  assert.ok(listWorldCountries().length >= 40);
  assert.ok(listWorldCities().length >= 250);
  const paths = new Set(WORLD_CITIES.map((city) => worldCityPath(city)));
  assert.equal(paths.size, WORLD_CITIES.length);
  for (const country of listWorldCountries()) {
    assert.ok(citiesInCountry(country.slug).length >= 1, country.slug);
  }
});

test("resolves London, UK and nearby cities in the same country", () => {
  const london = getWorldCity("united-kingdom", "london");
  assert.ok(london);
  assert.equal(london?.countryCode, "GB");
  assert.equal(worldCityPath(london!), "/bible-study/world/united-kingdom/london");
  assert.equal(worldPlaceLabel(london!), "London, United Kingdom");
  const nearby = nearbyWorldCities(london!, 5);
  assert.ok(nearby.length >= 1);
  for (const city of nearby) {
    assert.equal(city.countrySlug, "united-kingdom");
    assert.ok(getWorldCity(city.countrySlug, city.slug));
  }
});

test("search finds global cities and unified US+world hits", () => {
  const hits = searchWorldCities("lagos nigeria");
  assert.ok(hits.some((city) => city.slug === "lagos" && city.countrySlug === "nigeria"));
  assert.deepEqual(searchWorldCities(""), []);
  const all = searchAllPlaces("toronto");
  assert.ok(all.some((hit) => hit.kind === "world" && hit.city.slug === "toronto"));
});

test("featured cities and start href keep country context", () => {
  assert.ok(featuredWorldCities(10).length === 10);
  assert.equal(worldCountryPath("philippines"), "/bible-study/world/philippines");
  assert.equal(getWorldCountry("australia")?.code, "AU");
  const href = worldStartGroupHref({ name: "Sydney", countryName: "Australia" });
  assert.match(href, /^\/signup\?next=/);
  assert.match(decodeURIComponent(href), /city=Sydney/);
  assert.match(decodeURIComponent(href), /country=Australia/);
});
