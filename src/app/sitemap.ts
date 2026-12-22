import type { MetadataRoute } from "next";
import { BOOKS } from "@/lib/bible/books";
import {
  cityPath,
  listCities,
  listStates,
  listWorldCities,
  listWorldCountries,
  statePath,
  worldCityPath,
  worldCountryPath,
} from "@/lib/bible-study";
import { VERSE_TOPICS, VERSE_TOPICS_HUB_PATH, verseTopicPath } from "@/lib/bible/verse-topics";
import { listPublishedBlogPosts } from "@/lib/blog/published";
import { COURSE_LESSONS, COURSE_PATH, courseLessonPath } from "@/lib/course";
import { HELP_PATH, HELP_TOPICS, helpTopicPath } from "@/lib/help";
import { BIBLE_PEOPLE, PEOPLE_PATH, peoplePath } from "@/lib/people";
import { PRAYER_GUIDES, PRAYERS_PATH, prayerPath } from "@/lib/prayers";
import { READING_PLANS, READING_PLANS_PATH, readingPlanPath } from "@/lib/reading-plans";
import { listApprovedGroups } from "@/lib/groups/queries";
import { SITE } from "@/lib/groups/seo";
import { groupPublicPath } from "@/lib/groups/slug";
import { CONTENT_DATE, articleLastModified, articlePath, articlesForTopic, publishedChristianityArticles } from "@/lib/seo/content";
import { absoluteUrl } from "@/lib/seo/jsonld";
import { TOPIC_HUBS, topicPath } from "@/lib/seo/topics";

const PAGES = [
  "/",
  "/why",
  "/bible-study",
  "/bible-study/host-kit",
  COURSE_PATH,
  HELP_PATH,
  PRAYERS_PATH,
  "/christianity",
  "/es/christianity",
  "/bible",
  PEOPLE_PATH,
  READING_PLANS_PATH,
  VERSE_TOPICS_HUB_PATH,
  "/privacy",
  "/terms",
  "/statement-of-faith",
  "/leader-commitments",
  "/fund",
];

const latest = (dates: string[]) => dates.reduce((max, date) => (date > max ? date : max), "") || CONTENT_DATE;

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const groups = await listApprovedGroups().catch(() => []);
  const posts = (await listPublishedBlogPosts()).map((post) => ({ path: `/blog/${post.slug}`, date: post.dateModified ?? post.date }));
  const articles = await publishedChristianityArticles();
  const esArticles = await publishedChristianityArticles("es");
  const pageDates: Record<string, string> = {
    "/christianity": latest(articles.map(articleLastModified)),
    "/es/christianity": latest(esArticles.map(articleLastModified)),
  };
  const entry = (path: string, lastModified = CONTENT_DATE) => ({ url: absoluteUrl(path), lastModified });

  return [
    ...PAGES.map((path) => entry(path, pageDates[path])),
    ...posts.map((post) => entry(post.path, post.date)),
    ...articles.map((article) => entry(articlePath(article.slug), articleLastModified(article))),
    ...esArticles.map((article) => entry(articlePath(article.slug, "es"), articleLastModified(article))),
    ...TOPIC_HUBS.map((hub) => entry(topicPath(hub.slug), latest(articlesForTopic(hub, articles).map(articleLastModified)))),
    ...TOPIC_HUBS.map((hub) => entry(topicPath(hub.slug, "es"), latest(articlesForTopic(hub, esArticles).map(articleLastModified)))),
    ...VERSE_TOPICS.map((topic) => entry(verseTopicPath(topic.slug))),
    ...COURSE_LESSONS.map((lesson) => entry(courseLessonPath(lesson.slug))),
    ...HELP_TOPICS.map((topic) => entry(helpTopicPath(topic.slug))),
    ...BIBLE_PEOPLE.map((person) => entry(peoplePath(person.slug))),
    ...PRAYER_GUIDES.map((guide) => entry(prayerPath(guide.slug))),
    ...READING_PLANS.map((plan) => entry(readingPlanPath(plan.slug))),
    ...BOOKS.flatMap((book) => [
      entry(`/bible/${book.slug}`),
      entry(`/bible/${book.slug}/questions`),
      ...Array.from({ length: book.chapterCount }, (_, index) => entry(`/bible/${book.slug}/${index + 1}`)),
    ]),
    ...listStates().map((state) => entry(statePath(state.slug))),
    ...listCities().map((city) => entry(cityPath(city))),
    ...listWorldCountries().map((country) => entry(worldCountryPath(country.slug))),
    ...listWorldCities().map((city) => entry(worldCityPath(city))),
    ...groups.filter((group) => !group.is_demo).map((group) => ({ url: `${SITE}${groupPublicPath(group)}` })),
  ];
}
