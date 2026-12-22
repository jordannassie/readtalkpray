import assert from "node:assert/strict";
import test from "node:test";
import { BOOKS, ES_BOOK_ALIASES, getBookByName, normalizeBookName } from "./books";

test("every book has at least one Spanish alias", () => {
  for (const book of BOOKS) {
    assert.ok((ES_BOOK_ALIASES[book.slug] ?? []).length > 0, book.slug);
  }
});

test("Spanish and English book names resolve, accents optional", () => {
  assert.equal(getBookByName("Juan")?.slug, "john");
  assert.equal(getBookByName("John")?.slug, "john");
  assert.equal(getBookByName("Isaías")?.slug, "isaiah");
  assert.equal(getBookByName("Isaias")?.slug, "isaiah");
  assert.equal(getBookByName("Génesis")?.slug, "genesis");
  assert.equal(getBookByName("Salmo")?.slug, "psalms");
  assert.equal(getBookByName("Salmos")?.slug, "psalms");
  assert.equal(getBookByName("Psalm")?.slug, "psalms");
  assert.equal(getBookByName("1 Corintios")?.slug, "1-corinthians");
  assert.equal(getBookByName("Apocalipsis")?.slug, "revelation");
  assert.equal(getBookByName("Esdras")?.slug, "ezra");
  assert.equal(getBookByName("Tito")?.slug, "titus");
  assert.equal(getBookByName("Unknown"), undefined);
});

test("normalizeBookName strips diacritics", () => {
  assert.equal(normalizeBookName("Isaías"), "isaias");
  assert.equal(normalizeBookName("  Génesis "), "genesis");
});
