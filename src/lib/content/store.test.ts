import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { articlePath, articleRevalidatePaths } from "./paths";
import { getPublishedArticle, getPublishedArticles, getSeedArticles, getTopicArticles, mergeArticles } from "./store";
import { TOPIC_PILLARS } from "./topics";
import type { ContentArticleRow } from "./types";

delete process.env.NEXT_PUBLIC_SUPABASE_URL;

const row = (slug: string, change: Partial<ContentArticleRow> = {}): ContentArticleRow => ({
  id: slug,
  slug,
  title: "From the database",
  topic_slug: null,
  keywords: [],
  answer_summary: "Summary",
  intro: null,
  body_markdown: null,
  sections: [],
  references: [],
  faq: [],
  status: "published",
  content_type: "christianity",
  locale: "en",
  author: null,
  image_url: null,
  cta: null,
  published_at: "2026-12-22T00:00:00Z",
  updated_at: "2026-12-22T00:00:00Z",
  created_at: "2026-12-22T00:00:00Z",
  source: "openai",
  ...change,
});

test("database rows replace seed articles by slug and locale", () => {
  const seed = getSeedArticles();
  const merged = mergeArticles(seed, [row("who-is-jesus"), row("what-is-grace"), row("who-is-jesus", { locale: "es" })]);
  assert.equal(merged.length, seed.length + 2);
  const replaced = merged.find((article) => article.slug === "who-is-jesus" && article.locale === "en");
  assert.equal(replaced?.title, "From the database");
  assert.equal(replaced?.topicSlug, "jesus-christ");
  assert.ok(replaced?.imageUrl);
});

test("seed content is served without Supabase", async () => {
  const christianity = await getPublishedArticles();
  assert.ok(christianity.length && christianity.every((article) => article.contentType === "christianity"));
  const blog = await getPublishedArticles({ contentType: "blog" });
  assert.ok(blog.length && blog.every((article) => article.bodyMarkdown));
  assert.equal((await getPublishedArticle("who-is-jesus"))?.source, "seed");
  assert.equal(await getPublishedArticle("how-to-lead-a-bible-study"), null);
  assert.ok(await getPublishedArticle("how-to-lead-a-bible-study", { contentType: "blog" }));
  assert.ok((await getTopicArticles("prayer")).length);
  const pillars = new Set<string | null>(TOPIC_PILLARS.map((topic) => topic.slug));
  for (const article of getSeedArticles()) assert.ok(pillars.has(article.topicSlug ?? ""), article.slug);
});

test("paths follow the content type and locale", () => {
  assert.equal(articlePath({ slug: "a", contentType: "blog" }), "/blog/a");
  assert.equal(articlePath({ slug: "a", contentType: "christianity" }), "/christianity/a");
  assert.equal(articlePath({ slug: "a", contentType: "christianity", locale: "es" }), "/es/christianity/a");
  assert.ok(articleRevalidatePaths({ slug: "a", contentType: "christianity", topicSlug: "prayer" }).includes("/christianity/topics/prayer"));
  assert.ok(
    articleRevalidatePaths({ slug: "a", contentType: "christianity", topicSlug: "prayer", locale: "es" }).includes(
      "/es/christianity/topics/prayer",
    ),
  );
});

test("content.sql seeds every pillar and editorial post 11-22", () => {
  const sql = fs.readFileSync(new URL("../../../supabase/content.sql", import.meta.url), "utf8");
  for (const topic of TOPIC_PILLARS) assert.ok(sql.includes(`('${topic.slug}', '`), topic.slug);
  const calendar = fs.readFileSync(new URL("../../../EDITORIAL_CALENDAR.md", import.meta.url), "utf8");
  const upNext = [...calendar.matchAll(/^\| (1[1-9]|2[0-2]) \| ([a-z0-9-]+) \|/gm)].map((match) => match[2]);
  assert.equal(upNext.length, 12);
  for (const slug of upNext) assert.ok(sql.includes(`'${slug}'`), slug);
});
