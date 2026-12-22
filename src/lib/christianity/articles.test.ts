import assert from "node:assert/strict";
import test from "node:test";
import {
  ARTICLE_REDIRECTS,
  ARTICLES,
  FEATURED,
  TOPIC_PILLARS,
  TOPICS,
  filterArticles,
  getArticle,
  scriptureHref,
} from "./articles";
import { QUESTION_CARDS } from "./questions";

const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

test("featured questions are in the library", () => {
  for (const card of FEATURED) {
    assert.equal(ARTICLES.some((article) => article.slug === card.slug && article.title === card.title), true);
  }
});

test("search matches title, topic, and keywords", () => {
  assert.equal(filterArticles(ARTICLES, "baptized").some((article) => article.slug === "why-get-baptized"), true);
  assert.equal(filterArticles(ARTICLES, "prayer").some((article) => article.topic === "Prayer"), true);
  assert.equal(filterArticles(ARTICLES, "resurrection").some((article) => article.slug === "did-jesus-rise-from-the-dead"), true);
  assert.equal(filterArticles(ARTICLES, "who is jesus").some((article) => article.slug === "who-is-jesus"), true);
  assert.equal(filterArticles(ARTICLES, "how to be saved").some((article) => article.slug === "how-can-i-be-saved"), true);
  assert.equal(filterArticles(ARTICLES, "how to find a church").some((article) => article.slug === "how-to-find-a-church"), true);
  assert.equal(filterArticles(ARTICLES, "how to start a bible study").some((article) => article.slug === "how-to-start-a-bible-study"), true);
  assert.equal(filterArticles(ARTICLES, "zzzz-no-match").length, 0);
});

test("slugs are unique and the merged prayer article redirects", () => {
  assert.equal(new Set(ARTICLES.map((article) => article.slug)).size, ARTICLES.length);
  assert.equal(ARTICLES.length, 36);
  for (const pillar of TOPIC_PILLARS) {
    assert.ok(ARTICLES.some((article) => article.topicSlug === pillar.slug), pillar.slug);
  }
  assert.equal(getArticle("does-god-hear-prayer"), undefined);
  assert.equal(ARTICLE_REDIRECTS["does-god-hear-prayer"], "does-god-hear-my-prayers");
  for (const [from, to] of Object.entries(ARTICLE_REDIRECTS)) {
    assert.equal(getArticle(from), undefined, from);
    assert.ok(getArticle(to), to);
  }
});

test("every article has an answer summary of 40 to 60 words", () => {
  for (const article of ARTICLES) {
    const words = wordCount(article.answerSummary);
    assert.ok(words >= 40 && words <= 60, `${article.slug}: ${words} words`);
  }
});

test("every article has distinct follow-up questions", () => {
  for (const article of ARTICLES) {
    assert.ok(article.faq.length >= 3 && article.faq.length <= 6, article.slug);
    const questions = article.faq.map((item) => item.question.toLowerCase());
    assert.equal(new Set(questions).size, questions.length, article.slug);
    assert.ok(!questions.includes(article.title.toLowerCase()), article.slug);
    for (const item of article.faq) assert.ok(item.answer.trim(), `${article.slug}: ${item.question}`);
  }
});

test("every article belongs to a topic pillar and has bylines and dates", () => {
  for (const article of ARTICLES) {
    const pillar = TOPIC_PILLARS.find((item) => item.slug === article.topicSlug);
    assert.ok(pillar, article.slug);
    assert.equal(article.topic, pillar.label, article.slug);
    assert.ok(TOPICS.includes(article.topic), article.slug);
    assert.ok(article.author, article.slug);
    assert.match(article.publishedAt ?? "", /^\d{4}-\d{2}-\d{2}$/);
    assert.match(article.updatedAt ?? "", /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("articles are substantial and every reference links to the public Bible", () => {
  const flagships = [
    "who-is-jesus",
    "how-can-i-be-saved",
    "how-do-i-read-the-bible",
    "how-do-i-pray",
    "where-should-i-start-reading-the-bible",
    "why-join-a-bible-group",
    "can-i-start-a-bible-group",
    "what-is-the-church",
    "how-can-i-find-community",
    "how-to-find-a-church",
    "how-to-start-a-bible-study",
  ];
  for (const article of ARTICLES) {
    const sections = article.sections ?? [];
    assert.ok(sections.length >= 3, article.slug);
    const words = wordCount(
      [
        article.intro,
        ...sections.flatMap((section) => [section.heading, ...section.paragraphs]),
        ...article.faq.flatMap((item) => [item.question, item.answer]),
      ].join(" "),
    );
    const minimum = flagships.includes(article.slug) ? 700 : 450;
    assert.ok(words >= minimum, `${article.slug}: ${words} words`);
    assert.ok(article.cta && !article.cta.href.startsWith("/app/bible"), article.slug);
    for (const reference of article.references) {
      assert.match(scriptureHref(reference) ?? "", /^\/bible\/[a-z0-9-]+\/\d+$/, `${article.slug}: ${reference}`);
    }
  }
});

test("scripture links point at the public Bible", () => {
  assert.equal(scriptureHref("John 3:16"), "/bible/john/3");
  assert.equal(scriptureHref("1 John 5:14–15"), "/bible/1-john/5");
  assert.equal(scriptureHref("Psalm 34:17"), "/bible/psalms/34");
  assert.equal(scriptureHref("Daniel 6:10"), "/bible/daniel/6");
  assert.equal(scriptureHref("John 99:1"), null);
  assert.equal(scriptureHref("Unknown 1:1"), null);
});

test("Spanish scripture links resolve with and without accents", () => {
  assert.equal(scriptureHref("Juan 3:16"), "/bible/john/3");
  assert.equal(scriptureHref("Mateo 9:35"), "/bible/matthew/9");
  assert.equal(scriptureHref("Isaías 53:5"), "/bible/isaiah/53");
  assert.equal(scriptureHref("Isaias 53:5"), "/bible/isaiah/53");
  assert.equal(scriptureHref("Génesis 1:1"), "/bible/genesis/1");
  assert.equal(scriptureHref("Salmos 23:1"), "/bible/psalms/23");
  assert.equal(scriptureHref("Salmo 23:1"), "/bible/psalms/23");
  assert.equal(scriptureHref("Hechos 2:38"), "/bible/acts/2");
  assert.equal(scriptureHref("Romanos 8:28"), "/bible/romans/8");
  assert.equal(scriptureHref("1 Corintios 13:4"), "/bible/1-corinthians/13");
  assert.equal(scriptureHref("Apocalipsis 21:4"), "/bible/revelation/21");
  assert.equal(scriptureHref("1 Juan 5:14–15"), "/bible/1-john/5");
  assert.equal(scriptureHref("Éxodo 20:1"), "/bible/exodus/20");
  assert.equal(scriptureHref("Exodo 20:1"), "/bible/exodus/20");
});

test("new questions are searchable articles with images", () => {
  assert.equal(QUESTION_CARDS.length, 10);
  for (const card of QUESTION_CARDS) {
    const article = ARTICLES.find((item) => item.slug === card.slug);
    assert.ok(article);
    assert.equal(article.title, card.title);
    assert.equal(article.image, card.image);
  }
  const prayer = filterArticles(ARTICLES, "prayer").map((article) => article.slug);
  assert.ok(prayer.includes("how-do-i-pray"));
  assert.ok(prayer.includes("does-god-hear-my-prayers"));
  for (const word of ["church", "friends"]) {
    const found = filterArticles(ARTICLES, word).map((article) => article.slug);
    assert.ok(found.includes("why-join-a-bible-group"));
    assert.ok(found.includes("how-can-i-find-community"));
  }
  const jesus = filterArticles(ARTICLES, "jesus").map((article) => article.slug);
  assert.ok(jesus.includes("who-is-jesus"));
  assert.ok(jesus.includes("how-do-i-follow-jesus"));
});
