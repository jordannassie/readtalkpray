import type { MetadataRoute } from "next";
import { SITE } from "@/lib/groups/seo";

// "/leader" is a prefix match, so the public /leader-commitments page needs its own longer allow rule.
const ALLOW = ["/", "/leader-commitments", "/openapi.json", "/agent-search"];
const DISALLOW = ["/app/", "/api/", "/admin", "/dashboard", "/login", "/signup", "/csv", "/profile", "/leader", "/events", "/training"];

// A crawler obeys only the most specific group that names it, so every named group repeats the private paths.
const CRAWLERS = [
  "*",
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({ userAgent, allow: ALLOW, disallow: DISALLOW })),
    sitemap: `${SITE}/sitemap.xml`,
  };
}
