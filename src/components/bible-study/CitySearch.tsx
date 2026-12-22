"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { featuredPlaceHits, searchAllPlaces } from "@/lib/bible-study/world-cities";
import type { PlaceSearchHit } from "@/lib/bible-study/types";

export function CitySearch({ initial }: { initial?: PlaceSearchHit[] }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const fallback = useMemo(() => initial ?? featuredPlaceHits(8), [initial]);
  const results = useMemo(() => {
    const trimmed = deferred.trim();
    if (!trimmed) return fallback.slice(0, 8);
    return searchAllPlaces(trimmed, 12);
  }, [deferred, fallback]);

  return (
    <div className="rounded-[28px] border border-[#d5deea] bg-white p-5 shadow-sm sm:p-6">
      <label className="block text-sm font-semibold text-[#142033]" htmlFor="city-search">
        Find your city
      </label>
      <input
        id="city-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search U.S. or global city…"
        className="mt-2 h-12 w-full rounded-2xl border border-[#d5deea] bg-[#f8fafc] px-4 text-sm outline-none transition focus:border-[#1976F3] focus:bg-white"
        autoComplete="off"
      />
      <ul className="mt-4 divide-y divide-[#eef2f7]">
        {results.length === 0 ? (
          <li className="py-3 text-sm text-[#667085]">No cities matched. Try another spelling, or browse by state or country below.</li>
        ) : (
          results.map((hit) => (
            <li key={`${hit.kind}:${hit.href}`}>
              <Link href={hit.href} className="flex items-center justify-between gap-3 py-3 text-sm transition hover:text-[#1976F3]">
                <span>
                  <span className="font-semibold text-[#142033]">{hit.label}</span>
                  <span className="mt-0.5 block text-xs text-[#667085]">
                    {hit.kind === "us" ? "United States" : hit.city.countryName}
                    {hit.secondary ? ` · ${hit.secondary}` : ""}
                  </span>
                </span>
                <span className="text-[#1976F3]">View →</span>
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
