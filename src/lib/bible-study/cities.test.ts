import assert from "node:assert/strict";
import test from "node:test";
import {
  citiesInState,
  cityPath,
  featuredCities,
  getCity,
  getState,
  listCities,
  listStates,
  nearbyCities,
  searchCities,
  startGroupHref,
  statePath,
} from "./cities";
import { US_CITIES } from "./cities-data";

test("covers all 50 states and DC with unique city paths", () => {
  assert.equal(listStates().length, 51);
  assert.ok(listCities().length >= 450);
  const paths = new Set(US_CITIES.map((city) => cityPath(city)));
  assert.equal(paths.size, US_CITIES.length);
  for (const state of listStates()) {
    assert.ok(citiesInState(state.slug).length >= 1, state.slug);
  }
});

test("resolves Austin, TX and nearby cities with valid slugs", () => {
  const austin = getCity("texas", "austin");
  assert.ok(austin);
  assert.equal(austin?.stateAbbr, "TX");
  assert.equal(cityPath(austin!), "/bible-study/texas/austin");
  const nearby = nearbyCities(austin!, 5);
  assert.equal(nearby.length, 5);
  for (const city of nearby) {
    assert.ok(getCity(city.stateSlug, city.slug));
  }
});

test("search finds cities by name and state", () => {
  const hits = searchCities("frisco tx");
  assert.ok(hits.some((city) => city.slug === "frisco" && city.stateSlug === "texas"));
  assert.deepEqual(searchCities(""), []);
});

test("featured cities and start href keep place context", () => {
  assert.ok(featuredCities(10).length === 10);
  assert.equal(statePath("tennessee"), "/bible-study/tennessee");
  assert.equal(getState("district-of-columbia")?.abbr, "DC");
  const href = startGroupHref({ name: "Austin", stateAbbr: "TX" });
  assert.match(href, /^\/signup\?next=/);
  assert.match(decodeURIComponent(href), /city=Austin/);
  assert.match(decodeURIComponent(href), /state=TX/);
});
