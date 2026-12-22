#!/usr/bin/env node
// Blog and site SEO + content checks.
//   node scripts/seo-check.mjs              -> validate content/blog/*.mdx and config (no network)
//   node scripts/seo-check.mjs <base-url>   -> also check a running site or deploy preview
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, "content", "blog");
const errors = [];
const warnings = [];
let passed = 0;

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);
const ok = () => {
  passed += 1;
};

function plainWords(markdown) {
  const text = markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.split(" ").length : 0;
}

function christianitySlugs() {
  const dir = path.join(ROOT, "src", "lib", "christianity");
  const slugs = new Set();
  for (const file of fs.readdirSync(dir, { recursive: true })) {
    if (!String(file).endsWith(".ts") || String(file).endsWith(".test.ts")) continue;
    const source = fs.readFileSync(path.join(dir, String(file)), "utf8");
    for (const match of source.matchAll(/slug:\s*"([^"]+)"/g)) slugs.add(match[1]);
  }
  return slugs;
}

// Demo groups are not real. Posts must never name them, their leaders, or their meeting times.
function bannedDemoTerms() {
  const source = fs.readFileSync(path.join(ROOT, "src/lib/groups/demo.ts"), "utf8");
  const terms = new Set();
  for (const match of source.matchAll(/(?:\bname|leader_name):\s*"([^"]+)"/g)) terms.add(match[1]);
  return [...terms];
}

function checkContent() {
  if (!fs.existsSync(BLOG_DIR)) {
    fail("content/blog does not exist");
    return;
  }
  const files = fs.readdirSync(BLOG_DIR).filter((file) => /\.mdx?$/.test(file));
  if (!files.length) fail("content/blog has no posts");
  const existing = christianitySlugs();
  const banned = bannedDemoTerms();
  const titles = new Map();
  const descriptions = new Map();

  for (const file of files) {
    const slug = file.replace(/\.mdx?$/, "");
    const where = `content/blog/${file}`;
    const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(`${where}: slug must be lowercase-with-hyphens`);
    else ok();
    if (existing.has(slug)) fail(`${where}: slug collides with /christianity/${slug}`);
    else ok();

    for (const key of ["title", "description", "date", "author", "tags", "category"]) {
      if (data[key] === undefined || data[key] === "") fail(`${where}: missing frontmatter "${key}"`);
      else ok();
    }
    const title = String(data.title ?? "");
    const description = String(data.description ?? "");
    if (title.length >= 60) fail(`${where}: title is ${title.length} characters (must be under 60)`);
    else ok();
    if (description.length < 150 || description.length > 160)
      fail(`${where}: description is ${description.length} characters (must be 150-160)`);
    else ok();
    const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(`${where}: date must be YYYY-MM-DD`);
    else ok();
    if (!Array.isArray(data.tags) || data.tags.length < 3 || data.tags.length > 6) fail(`${where}: use 3-6 tags`);
    else ok();

    if (titles.has(title)) fail(`${where}: duplicate title with ${titles.get(title)}`);
    titles.set(title, where);
    if (descriptions.has(description)) fail(`${where}: duplicate description with ${descriptions.get(description)}`);
    descriptions.set(description, where);

    const words = plainWords(content);
    if (words < 1200 || words > 1800) fail(`${where}: ${words} words (must be 1,200-1,800)`);
    else ok();

    const firstBlock = content.trim().split(/\n\s*\n/)[0] ?? "";
    if (!/^\*\*[^*]+\*\*/.test(firstBlock.trim())) fail(`${where}: opening must start with a bold, answer-first sentence`);
    else ok();

    if (/^#\s/m.test(content)) fail(`${where}: do not use an H1 in the body (the page renders the title as H1)`);
    else ok();
    if (!/^##\s+(FAQ|Frequently Asked Questions)/m.test(content)) fail(`${where}: missing "## FAQ" section`);
    else ok();
    const faqCount = (content.split(/^##\s+(?:FAQ|Frequently Asked Questions).*$/m)[1] ?? "").split(/^##\s/m)[0].match(/^###\s+/gm)?.length ?? 0;
    if (faqCount < 3) fail(`${where}: FAQ needs at least 3 "###" questions (found ${faqCount})`);
    else ok();
    if (!/^##\s+Conclusion/m.test(content)) fail(`${where}: missing "## Conclusion" section`);
    else ok();

    const links = [...content.matchAll(/\]\((\/[^)\s]*)\)/g)].map((match) => match[1]);
    if (links.length < 3) fail(`${where}: needs 3+ internal links (found ${links.length})`);
    else ok();
    if (!links.some((link) => link.startsWith("/christianity/"))) fail(`${where}: link at least one /christianity/* article`);
    else ok();
    if (!links.some((link) => link.startsWith("/#groups") || link.startsWith("/app/groups"))) fail(`${where}: link the group finder (/#groups)`);
    else ok();
    if (!links.some((link) => link.startsWith("/app/start"))) fail(`${where}: link start-a-group (/app/start)`);
    else ok();
    for (const link of links) {
      const clean = link.split("#")[0].replace(/\/$/, "");
      const target = clean.match(/^\/christianity\/([^/]+)$/)?.[1];
      if (target && !existing.has(target)) fail(`${where}: broken link ${link}`);
      const blogTarget = clean.match(/^\/blog\/([^/]+)$/)?.[1];
      if (blogTarget && !fs.existsSync(path.join(BLOG_DIR, `${blogTarget}.mdx`))) fail(`${where}: broken link ${link}`);
    }

    for (const term of banned) {
      if (content.includes(term) || title.includes(term) || description.includes(term))
        fail(`${where}: names a demo group or leader ("${term}"). Demo groups are not real.`);
    }
    if (/\b(TODO|TBD|lorem ipsum)\b/i.test(content)) fail(`${where}: contains a placeholder`);
    else ok();

    const scripture = content.match(/\((?:[1-3] )?[A-Z][a-z]+ \d+:\d+(?:[–-]\d+)?, (?:KJV|WEB)\)/g) ?? [];
    if (!scripture.length) warn(`${where}: no "(Book 1:2, KJV)" style scripture citation found`);
    else ok();
  }
}

function checkRedirects() {
  const config = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
  if (!config.includes('"/christianity/does-god-hear-prayer"'))
    warn("next.config.ts: no redirect for the duplicate /christianity/does-god-hear-prayer");
  else ok();
  if (!config.includes('source: "/blog"') || !config.includes('destination: "/christianity"'))
    fail('next.config.ts: missing permanent redirect from /blog to /christianity');
  else ok();
}

async function checkSite(base) {
  const origin = base.replace(/\/$/, "");
  const get = async (pathname) => {
    const response = await fetch(`${origin}${pathname}`, { redirect: "follow" });
    return { status: response.status, text: await response.text(), type: response.headers.get("content-type") ?? "" };
  };
  for (const pathname of [
    "/feed.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/sitemap.xml",
    "/robots.txt",
    "/christianity",
    "/christianity/who-is-jesus",
    "/christianity/topics/jesus-christ",
    "/christianity/topics/god-holy-spirit",
    "/es/christianity",
    "/es/christianity/who-is-jesus",
    "/es/christianity/topics/jesus-christ",
    "/bible",
    "/bible/john",
    "/bible/john/1",
    "/bible/verses",
    "/bible/verses/anxiety",
    "/bible-study",
    "/bible-study/texas",
    "/bible-study/texas/austin",
    "/bible-study/host-kit",
    "/bible-study/course",
    "/bible-study/course/who-is-jesus-christ",
    "/help",
    "/help/anxiety",
    "/prayers",
    "/prayers/morning-prayer",
    "/bible/people",
    "/bible/people/moses",
    "/bible/reading-plans",
    "/bible/reading-plans/7-day-who-is-jesus",
    "/bible/reading-plans/one-year-whole-bible",
    "/openapi.json",
    "/agent-search?q=jesus",
    "/bible-study/world/united-kingdom",
    "/bible-study/world/united-kingdom/london",
  ]) {
    const { status } = await get(pathname);
    if (status !== 200) fail(`${pathname} returned ${status}`);
    else ok();
  }
  const article = await get("/christianity/who-is-jesus");
  if (!/<h1[^>]*>Who Is Jesus\?/.test(article.text)) fail("/christianity/who-is-jesus is missing the question as H1");
  else ok();
  if (!/Short answer/.test(article.text)) fail("/christianity/who-is-jesus is missing the short answer block");
  else ok();
  if (!/"@type":"FAQPage"/.test(article.text) || !/"@type":"QAPage"/.test(article.text)) fail("/christianity/who-is-jesus is missing FAQPage or QAPage JSON-LD");
  else ok();
  if (/\/app\/bible\//.test(article.text)) fail("/christianity/who-is-jesus still links to the noindex /app/bible reader");
  else ok();
  const verses = await get("/bible/verses/anxiety");
  if (!/"@type":"CollectionPage"/.test(verses.text) || !/"@type":"FAQPage"/.test(verses.text) || !/"@type":"BreadcrumbList"/.test(verses.text))
    fail("/bible/verses/anxiety is missing CollectionPage, FAQPage, or BreadcrumbList JSON-LD");
  else ok();
  const esHub = await get("/es/christianity");
  if (!/hreflang="es"/i.test(esHub.text) && !/hreflang='es'/i.test(esHub.text))
    warn("/es/christianity missing hreflang=es (check alternates.languages in metadata)");
  else ok();
  const shareImage = await get("/og?title=Read%20Talk%20Pray");
  if (shareImage.status !== 200 || !shareImage.type.startsWith("image/")) fail(`/og returned ${shareImage.status} ${shareImage.type}`);
  else ok();
  const duplicate = await fetch(`${origin}/christianity/does-god-hear-prayer`, { redirect: "manual" });
  if (![301, 308].includes(duplicate.status)) warn(`/christianity/does-god-hear-prayer returned ${duplicate.status} (expected a permanent redirect)`);
  else ok();
  const blogHub = await fetch(`${origin}/blog`, { redirect: "manual" });
  const blogLocation = blogHub.headers.get("location") ?? "";
  if (![301, 308].includes(blogHub.status) || !/\/christianity\/?$/.test(blogLocation))
    fail(`/blog returned ${blogHub.status} → ${blogLocation || "(no location)"} (expected permanent redirect to /christianity)`);
  else ok();
  const robots = (await get("/robots.txt")).text;
  if (/Disallow:\s*\/blog/i.test(robots)) fail("robots.txt blocks /blog");
  else ok();
  if (/Disallow:\s*\/(christianity|bible)?\s*$/im.test(robots)) fail("robots.txt blocks the site, /christianity, or /bible");
  else ok();
  if (!/User-Agent:\s*GPTBot/i.test(robots)) warn("robots.txt does not name GPTBot");
  else ok();
  const sitemap = (await get("/sitemap.xml")).text;
  if (/readtalkpray\.com\/blog</.test(sitemap)) fail("sitemap.xml still lists the removed /blog hub");
  else ok();
  for (const path of [
    "/bible/verses",
    "/bible/verses/anxiety",
    "/es/christianity",
    "/es/christianity/who-is-jesus",
    "/bible-study",
    "/bible-study/texas/austin",
    "/bible-study/host-kit",
    "/bible-study/course",
    "/bible-study/course/who-is-jesus-christ",
    "/help",
    "/help/anxiety",
    "/prayers",
    "/prayers/morning-prayer",
    "/prayers/prayer-for-anxiety",
    "/bible/people",
    "/bible/people/moses",
    "/bible/people/jesus-christ",
    "/bible/reading-plans",
    "/bible/reading-plans/7-day-who-is-jesus",
    "/bible/reading-plans/30-day-gospels",
    "/bible/reading-plans/30-day-peace-and-prayer",
    "/bible/reading-plans/90-day-new-testament",
    "/bible/reading-plans/one-year-whole-bible",
    "/bible-study/world/united-kingdom",
    "/bible-study/world/united-kingdom/london",
  ]) {
    if (!sitemap.includes(path)) fail(`sitemap.xml is missing ${path}`);
    else ok();
  }
  const cityPage = await get("/bible-study/texas/austin");
  const cityHtml = cityPage.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/<h1[^>]*>Bible Study in Austin, TX/.test(cityHtml)) fail("/bible-study/texas/austin is missing the city H1");
  else ok();
  if (!/"@type":"FAQPage"/.test(cityHtml) || !/"@type":"BreadcrumbList"/.test(cityHtml) || !/"@type":"HowTo"/.test(cityHtml))
    fail("/bible-study/texas/austin is missing FAQPage, BreadcrumbList, or HowTo JSON-LD");
  else ok();
  if (!/Ask Jordan for help/.test(cityHtml)) fail("/bible-study/texas/austin is missing the Jordan host form");
  else ok();
  const worldCity = await get("/bible-study/world/united-kingdom/london");
  const worldHtml = worldCity.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/<h1[^>]*>Bible Study in London, United Kingdom/.test(worldHtml)) fail("/bible-study/world/united-kingdom/london is missing the city H1");
  else ok();
  if (!/"@type":"FAQPage"/.test(worldHtml) || !/"@type":"BreadcrumbList"/.test(worldHtml) || !/"@type":"HowTo"/.test(worldHtml))
    fail("/bible-study/world/united-kingdom/london is missing FAQPage, BreadcrumbList, or HowTo JSON-LD");
  else ok();
  if (!/Ask Jordan for help/.test(worldHtml)) fail("/bible-study/world/united-kingdom/london is missing the Jordan host form");
  else ok();
  if (!/"addressCountry":"GB"/.test(worldHtml) && !/"addressCountry": "GB"/.test(worldHtml))
    fail("/bible-study/world/united-kingdom/london JSON-LD is missing addressCountry GB");
  else ok();
  const hostKit = await get("/bible-study/host-kit");
  const hostKitHtml = hostKit.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/How to Start Your First Bible Group/.test(hostKitHtml)) fail("/bible-study/host-kit is missing the Host Kit H1");
  else ok();
  if (!/brand\/logo-black\.(webp|png)/.test(hostKitHtml)) fail("/bible-study/host-kit is missing the official Read Talk Pray logo");
  else ok();
  if (!/"@type":"HowTo"/.test(hostKitHtml) || !/"@type":"WebPage"/.test(hostKitHtml))
    fail("/bible-study/host-kit is missing HowTo or WebPage JSON-LD");
  else ok();
  const hub = await get("/bible-study");
  const hubHtml = hub.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/Start or Join a Bible Study Group in Your City/.test(hubHtml)) fail("/bible-study is missing the hub H1");
  else ok();
  if (!/Browse by country/i.test(hubHtml)) fail("/bible-study is missing the global countries browse section");
  else ok();
  const courseHub = await get("/bible-study/course");
  const courseHubHtml = courseHub.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/Free 12-Lesson Online Bible Study Course/.test(courseHubHtml)) fail("/bible-study/course is missing the course H1");
  else ok();
  if (!/"@type":"Course"/.test(courseHubHtml) || !/"@type":"BreadcrumbList"/.test(courseHubHtml))
    fail("/bible-study/course is missing Course or BreadcrumbList JSON-LD");
  else ok();
  const courseLesson = await get("/bible-study/course/who-is-jesus-christ");
  const courseLessonHtml = courseLesson.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/<h1[^>]*>Who Is Jesus Christ\?/.test(courseLessonHtml)) fail("/bible-study/course/who-is-jesus-christ is missing the lesson H1");
  else ok();
  if (!/"@type":"LearningResource"/.test(courseLessonHtml) || !/"@type":"FAQPage"/.test(courseLessonHtml))
    fail("/bible-study/course/who-is-jesus-christ is missing LearningResource or FAQPage JSON-LD");
  else ok();
  if (!/Listen to this lesson/.test(courseLessonHtml)) fail("/bible-study/course/who-is-jesus-christ is missing the lesson audio player");
  else ok();
  const helpHub = await get("/help");
  const helpHubHtml = helpHub.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/Biblical Help for Real Life/.test(helpHubHtml)) fail("/help is missing the Life Help H1");
  else ok();
  if (!/"@type":"CollectionPage"/.test(helpHubHtml) || !/"@type":"BreadcrumbList"/.test(helpHubHtml))
    fail("/help is missing CollectionPage or BreadcrumbList JSON-LD");
  else ok();
  const helpTopic = await get("/help/anxiety");
  const helpTopicHtml = helpTopic.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/"@type":"Article"/.test(helpTopicHtml) || !/"@type":"FAQPage"/.test(helpTopicHtml) || !/"@type":"BreadcrumbList"/.test(helpTopicHtml))
    fail("/help/anxiety is missing Article, FAQPage, or BreadcrumbList JSON-LD");
  else ok();
  if (!/Listen to this guide/.test(helpTopicHtml)) fail("/help/anxiety is missing the guide audio player");
  else ok();
  const peopleHub = await get("/bible/people");
  const peopleHubHtml = peopleHub.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/People of the Bible/.test(peopleHubHtml)) fail("/bible/people is missing the People of the Bible H1");
  else ok();
  if (!/"@type":"CollectionPage"/.test(peopleHubHtml) || !/"@type":"BreadcrumbList"/.test(peopleHubHtml))
    fail("/bible/people is missing CollectionPage or BreadcrumbList JSON-LD");
  else ok();
  const personPage = await get("/bible/people/moses");
  const personHtml = personPage.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/"@type":"Article"/.test(personHtml) || !/"@type":"FAQPage"/.test(personHtml) || !/"@type":"BreadcrumbList"/.test(personHtml))
    fail("/bible/people/moses is missing Article, FAQPage, or BreadcrumbList JSON-LD");
  else ok();
  if (!/Listen to this guide/.test(personHtml)) fail("/bible/people/moses is missing the guide audio player");
  else ok();
  const prayersHub = await get("/prayers");
  const prayersHubHtml = prayersHub.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/Prayers for Everyday Life/.test(prayersHubHtml)) fail("/prayers is missing the Prayers H1");
  else ok();
  if (!/"@type":"CollectionPage"/.test(prayersHubHtml) || !/"@type":"BreadcrumbList"/.test(prayersHubHtml))
    fail("/prayers is missing CollectionPage or BreadcrumbList JSON-LD");
  else ok();
  const prayerPage = await get("/prayers/morning-prayer");
  const prayerHtml = prayerPage.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/"@type":"Article"/.test(prayerHtml) || !/"@type":"FAQPage"/.test(prayerHtml) || !/"@type":"BreadcrumbList"/.test(prayerHtml))
    fail("/prayers/morning-prayer is missing Article, FAQPage, or BreadcrumbList JSON-LD");
  else ok();
  if (!/Listen &amp; Pray Along|Listen & Pray Along/.test(prayerHtml)) fail("/prayers/morning-prayer is missing the prayer audio player");
  else ok();
  const llms = (await get("/llms.txt")).text;
  if (!/bible-study/.test(llms)) fail("llms.txt is missing the bible-study hub");
  else ok();
  if (!/host-kit/.test(llms)) fail("llms.txt is missing the Host Kit");
  else ok();
  if (!/bible-study\/course/.test(llms)) fail("llms.txt is missing the free Bible study course");
  else ok();
  if (!/\/help/.test(llms)) fail("llms.txt is missing the Life Help hub");
  else ok();
  if (!/\/prayers/.test(llms)) fail("llms.txt is missing the Prayers hub");
  else ok();
  if (!/bible\/people/.test(llms)) fail("llms.txt is missing People of the Bible");
  else ok();
  if (!/bible\/reading-plans/.test(llms)) fail("llms.txt is missing Bible reading plans");
  else ok();
  if (!/openapi\.json/.test(llms)) fail("llms.txt is missing openapi.json");
  else ok();
  if (!/agent-search/.test(llms)) fail("llms.txt is missing agent-search");
  else ok();
  if (/\]\([^)]*\/blog\)/.test(llms)) fail("llms.txt still links to the removed /blog hub");
  else ok();
  const readingPlan = await get("/bible/reading-plans/7-day-who-is-jesus");
  const readingPlanHtml = readingPlan.text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/"@type":"HowTo"/.test(readingPlanHtml) || !/"@type":"FAQPage"/.test(readingPlanHtml) || !/"@type":"BreadcrumbList"/.test(readingPlanHtml))
    fail("/bible/reading-plans/7-day-who-is-jesus is missing HowTo, FAQPage, or BreadcrumbList JSON-LD");
  else ok();
  const openapi = await get("/openapi.json");
  if (openapi.status !== 200 || !/"openapi"\s*:\s*"3\.1/.test(openapi.text)) fail("/openapi.json is missing or not OpenAPI 3.1");
  else ok();
  const agentSearch = await get("/agent-search?q=jesus&limit=5");
  if (agentSearch.status !== 200 || !/"results"\s*:/.test(agentSearch.text)) fail("/agent-search did not return results JSON");
  else ok();
  if (!/User-Agent:\s*Google-Extended/i.test(robots)) warn("robots.txt does not name Google-Extended");
  else ok();
  if (!/Allow:\s*\/openapi\.json/i.test(robots) || !/Allow:\s*\/agent-search/i.test(robots))
    fail("robots.txt should explicitly allow /openapi.json and /agent-search");
  else ok();
  const files = fs.readdirSync(BLOG_DIR).filter((file) => /\.mdx?$/.test(file));
  for (const file of files) {
    const slug = file.replace(/\.mdx?$/, "");
    if (!sitemap.includes(`/blog/${slug}<`)) fail(`sitemap.xml is missing /blog/${slug}`);
    else ok();
    const { status, text } = await get(`/blog/${slug}`);
    if (status !== 200) {
      fail(`/blog/${slug} returned ${status}`);
      continue;
    }
    const checks = [
      [/<link rel="canonical" href="https:\/\/readtalkpray\.com\/blog\//, "canonical"],
      [/property="og:type" content="article"/, "og:type article"],
      [/name="twitter:card"/, "twitter:card"],
      [/"@type":"Article"/, "Article JSON-LD"],
      [/"@type":"FAQPage"/, "FAQPage JSON-LD"],
      [/"@type":"BreadcrumbList"/, "BreadcrumbList JSON-LD"],
      [/Get the Read Talk Pray app/, "app card"],
      [/<h1[^>]*>/, "H1"],
    ];
    for (const [pattern, label] of checks) {
      if (!pattern.test(text)) fail(`/blog/${slug}: missing ${label}`);
      else ok();
    }
    if (/name="robots" content="[^"]*noindex/.test(text)) fail(`/blog/${slug} is noindex`);
  }
  const missing = await get("/blog/this-post-does-not-exist");
  if (missing.status !== 404) fail(`/blog/this-post-does-not-exist returned ${missing.status} (expected 404)`);
  else ok();
}

checkContent();
checkRedirects();
const base = process.argv[2];
if (base) await checkSite(base);

for (const message of warnings) console.warn(`WARN  ${message}`);
for (const message of errors) console.error(`FAIL  ${message}`);
console.log(`\n${passed} checks passed, ${warnings.length} warnings, ${errors.length} failures${base ? ` (site: ${base})` : ""}`);
process.exit(errors.length ? 1 : 0);
