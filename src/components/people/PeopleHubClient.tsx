"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  BIBLE_PEOPLE,
  TESTAMENT_GROUPS,
  peoplePath,
  type BiblePerson,
  type TestamentId,
} from "@/lib/people";

function matchesQuery(person: BiblePerson, query: string) {
  if (!query) return true;
  const haystack = `${person.name} ${person.title} ${person.role} ${person.answerSummary} ${person.keyBooks.join(" ")}`.toLowerCase();
  return haystack.includes(query);
}

export function PeopleHubClient() {
  const [query, setQuery] = useState("");
  const [testament, setTestament] = useState<TestamentId | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIBLE_PEOPLE.filter((person) => {
      if (testament !== "all" && person.testament !== testament) return false;
      return matchesQuery(person, q);
    });
  }, [query, testament]);

  const grouped = TESTAMENT_GROUPS.map((group) => ({
    ...group,
    people: filtered.filter((person) => person.testament === group.id),
  })).filter((group) => group.people.length > 0);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 flex-1">
          <span className="sr-only">Search people of the Bible</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#98a2b3]" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Moses, Mary, Paul, Esther…"
            className="h-12 w-full rounded-full border border-[#d5deea] bg-white pl-11 pr-4 text-sm text-[#142033] outline-none ring-[#1976F3] placeholder:text-[#98a2b3] focus:ring-2"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Testament filters">
        <button
          type="button"
          role="tab"
          aria-selected={testament === "all"}
          onClick={() => setTestament("all")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            testament === "all" ? "bg-[#1976F3] text-white" : "bg-[#f3f8ff] text-[#1565d8] hover:bg-[#e8f1ff]"
          }`}
        >
          All people
        </button>
        {TESTAMENT_GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={testament === group.id}
            onClick={() => setTestament(group.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              testament === group.id ? "bg-[#1976F3] text-white" : "bg-[#f3f8ff] text-[#1565d8] hover:bg-[#e8f1ff]"
            }`}
          >
            {group.name}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <p className="mt-10 text-base text-[#52627a]">No people match that search. Try a name like “David” or “Peter.”</p>
      ) : (
        <div className="mt-12 space-y-14">
          {grouped.map((group) => (
            <section key={group.id} aria-labelledby={`people-${group.id}`}>
              <h2 id={`people-${group.id}`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {group.name}
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-[#52627a]">{group.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {group.people.map((person) => (
                  <li key={person.slug}>
                    <Link
                      href={peoplePath(person.slug)}
                      className="block rounded-[24px] border border-[#e6ebf2] bg-[#f8fafc] px-5 py-4 transition hover:border-[#1976F3]"
                    >
                      <p className="font-semibold text-[#142033]">{person.name}</p>
                      <p className="mt-1 text-xs font-semibold tracking-wide text-[#1976F3]">{person.role}</p>
                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#667085]">{person.answerSummary}</p>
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
