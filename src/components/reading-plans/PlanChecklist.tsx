"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useSyncExternalStore } from "react";
import { publicBibleHref } from "@/lib/bible/chapter";
import { setDayComplete, type ReadingDay } from "@/lib/reading-plans";
import {
  getClientReadySnapshot,
  getEmptyPlanProgressSnapshot,
  getPlanProgressSnapshot,
  getServerReadySnapshot,
  subscribeReadingPlanProgress,
} from "./reading-plan-progress-store";

type Props = {
  planSlug: string;
  dayCount: number;
  days: ReadingDay[];
  groupByWeek?: boolean;
};

function parseCompleted(snapshot: string) {
  const daysPart = snapshot.split(":")[1] || "";
  return new Set(
    daysPart
      .split(",")
      .map((value) => Number(value))
      .filter((value) => Number.isInteger(value) && value > 0),
  );
}

export function PlanChecklist({ planSlug, dayCount, days, groupByWeek = false }: Props) {
  const ready = useSyncExternalStore(subscribeReadingPlanProgress, getClientReadySnapshot, getServerReadySnapshot) === "1";
  const snapshot = useSyncExternalStore(
    subscribeReadingPlanProgress,
    () => getPlanProgressSnapshot(planSlug, dayCount),
    getEmptyPlanProgressSnapshot,
  );
  const completed = ready ? parseCompleted(snapshot) : new Set<number>();
  const percent = ready ? Number(snapshot.split(":")[0] || 0) : 0;
  const done = completed.size;

  function toggle(day: number) {
    setDayComplete(planSlug, day, !completed.has(day));
    window.dispatchEvent(new Event("rtp-reading-plan-progress"));
  }

  const sections = groupByWeek
    ? Array.from({ length: Math.ceil(days.length / 7) }, (_, index) => {
        const week = index + 1;
        const slice = days.slice(index * 7, index * 7 + 7);
        return { key: `week-${week}`, label: `Week ${week}`, days: slice };
      })
    : [{ key: "all", label: null as string | null, days }];

  return (
    <div>
      <section className="rounded-[28px] border border-[#cfe0fb] bg-[#f3f8ff] p-5 sm:p-6" aria-label="Reading plan progress">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#1976F3]">YOUR PROGRESS</p>
            <p className="mt-2 text-lg font-semibold tracking-tight text-[#142033]">
              {ready ? `${done} of ${dayCount} days complete · ${percent}%` : `0 of ${dayCount} days complete · 0%`}
            </p>
          </div>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white ring-1 ring-[#cfe0fb]">
          <div
            className="h-full rounded-full bg-[#1976F3] transition-[width] duration-500"
            style={{ width: `${ready ? percent : 0}%` }}
            role="progressbar"
            aria-valuenow={ready ? percent : 0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Reading plan progress"
          />
        </div>
      </section>

      <div className="mt-8 space-y-10">
        {sections.map((section) => (
          <section key={section.key} aria-label={section.label ?? "Daily readings"}>
            {section.label ? <h2 className="text-xl font-semibold tracking-tight text-[#142033]">{section.label}</h2> : null}
            <ol className={section.label ? "mt-4 space-y-3" : "space-y-3"}>
              {section.days.map((day) => {
                const isDone = completed.has(day.day);
                return (
                  <li
                    key={day.day}
                    className={`rounded-3xl border px-4 py-4 sm:px-5 ${
                      isDone ? "border-[#cfe0fb] bg-[#f3f8ff]" : "border-[#e6ebf2] bg-white"
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#1976F3]">Day {day.day}</p>
                        <p className="mt-1 text-base font-semibold tracking-tight text-[#142033]">{day.title}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {day.passages.map((passage) => (
                            <li key={`${passage.bookSlug}-${passage.chapter}`}>
                              <Link
                                href={publicBibleHref(passage.bookSlug, passage.chapter)}
                                className="rounded-full bg-[#e8f1ff] px-3 py-1 text-sm font-medium text-[#1565d8] hover:underline"
                              >
                                {passage.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggle(day.day)}
                        disabled={!ready}
                        aria-pressed={isDone}
                        className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold transition disabled:opacity-60 ${
                          isDone
                            ? "border-[#1976F3] bg-[#e8f1ff] text-[#1565d8]"
                            : "border-[#d0d5dd] bg-white text-[#142033] hover:border-[#1976F3] hover:text-[#1976F3]"
                        }`}
                      >
                        <span
                          className={`grid h-5 w-5 place-items-center rounded-full border ${
                            isDone ? "border-[#1976F3] bg-[#1976F3] text-white" : "border-[#d0d5dd] bg-white text-transparent"
                          }`}
                          aria-hidden
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {isDone ? "Done" : "Mark done"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
