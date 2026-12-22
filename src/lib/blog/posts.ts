import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { BlogFaq, BlogFrontmatter, BlogPost } from "./types";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function stripMarkdown(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function countWords(markdown: string) {
  const plain = stripMarkdown(markdown);
  return plain ? plain.split(" ").length : 0;
}

export function extractFaqs(markdown: string): BlogFaq[] {
  const lines = markdown.split("\n");
  const start = lines.findIndex((line) => /^##\s+(FAQ|Frequently Asked Questions)/i.test(line.trim()));
  if (start === -1) return [];
  const faqs: BlogFaq[] = [];
  let current: BlogFaq | null = null;
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^##\s+/.test(line)) break;
    const question = line.match(/^###\s+(.+)$/);
    if (question) {
      if (current) faqs.push(current);
      current = { question: question[1].trim(), answer: "" };
      continue;
    }
    if (current && line.trim()) current.answer = `${current.answer} ${stripMarkdown(line)}`.trim();
  }
  if (current) faqs.push(current);
  return faqs.filter((faq) => faq.question && faq.answer);
}

export function renderMarkdown(markdown: string) {
  const html = marked.parse(markdown, { async: false, gfm: true }) as string;
  // Give headings stable ids so the table of contents and shared links work.
  return html.replace(/<h([23])>(.*?)<\/h\1>/g, (_match, level: string, inner: string) => {
    const id = inner
      .replace(/<[^>]+>/g, "")
      .toLowerCase()
      .replace(/&[a-z#0-9]+;/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
}

function readPost(file: string): BlogPost {
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as Partial<BlogFrontmatter>;
  const rawDate: unknown = data.date;
  const date = rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : String(rawDate ?? "");
  const wordCount = countWords(content);
  return {
    slug,
    title: String(fm.title ?? slug),
    description: String(fm.description ?? ""),
    date,
    dateModified: fm.dateModified ? String(fm.dateModified) : undefined,
    author: String(fm.author ?? "Jordan Nassie"),
    tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
    category: String(fm.category ?? "Bible Study"),
    body: content,
    html: renderMarkdown(content),
    faqs: extractFaqs(content),
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / 230)),
  };
}

let cache: BlogPost[] | null = null;

export function getAllPosts(): BlogPost[] {
  if (cache) return cache;
  if (!fs.existsSync(BLOG_DIR)) return [];
  const posts = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => /\.mdx?$/.test(file))
    .map(readPost)
    .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)));
  cache = posts;
  return posts;
}

export function getPost(slug: string) {
  return getAllPosts().find((post) => post.slug === slug);
}

export function relatedPosts(slug: string, limit = 3) {
  const post = getPost(slug);
  if (!post) return [];
  return getAllPosts()
    .filter((other) => other.slug !== slug)
    .map((other) => ({
      other,
      score: (other.category === post.category ? 2 : 0) + other.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ other }) => other);
}

export function formatPostDate(date: string) {
  const parsed = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
