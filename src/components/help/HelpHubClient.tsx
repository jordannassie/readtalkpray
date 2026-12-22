"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  HELP_CATEGORIES,
  HELP_TOPICS,
  helpTopicPath,
  type HelpCategoryId,
  type HelpTopic,
} from "@/lib/help";

function matchesQuery(topic: HelpTopic, query: string) {
  if (!query) return true;
  const haystack = `${topic.name} ${topic.title} ${topic.answerSummary}`.toLowerCase();
  return haystack.includes(query);
}

export function HelpHubClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<HelpCategoryId | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELP_TOPICS.filter((topic) => {
      if (category !== "all" && topic.category !== category) return false;
      return matchesQuery(topic, q);
    });
  }, [query, category]);

  const grouped = HELP_CATEGORIES.map((item) => ({
    ...item,
    topics: filtered.filter((topic) => topic.category === item.id),
  })).filter((item) => item.topics.length > 0);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search life help topics</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#98a2b3]" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search anxiety, grief, marriage, purpose…"
            className="h-12 w-full rounded-full border border-[#d5deea] bg-white pl-11 pr-4 text-sm text-[#142033] outline-none ring-[#1976F3] placeholder:text-[#98a2b3] focus:ring-2"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Help categories">
        <button
          type="button"
          role="tab"
          aria-selected={category === "all"}
          onClick={() => setCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            category === "all" ? "bg-[#1976F3] text-white" : "bg-[#f3f8ff] text-[#1565d8] hover:bg-[#e8f1ff]"
          }`}
        >
          All topics
        </button>
        {HELP_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={category === item.id}
            onClick={() => setCategory(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              category === item.id ? "bg-[#1976F3] text-white" : "bg-[#f3f8ff] text-[#1565d8] hover:bg-[#e8f1ff]"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <p className="mt-10 text-base text-[#52627a]">No topics match that search. Try a broader word like “peace” or “family.”</p>
      ) : (
        <div className="mt-12 space-y-14">
          {grouped.map((group) => (
            <section key={group.id} aria-labelledby={`help-cat-${group.id}`}>
              <h2 id={`help-cat-${group.id}`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {group.name}
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">{group.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {group.topics.map((topic) => (
                  <li key={topic.slug}>
                    <Link
                      href={helpTopicPath(topic.slug)}
                      className="block rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4 transition hover:border-[#1976F3]"
                    >
                      <p className="font-semibold text-[#142033]">{topic.name}</p>
                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#667085]">{topic.answerSummary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
