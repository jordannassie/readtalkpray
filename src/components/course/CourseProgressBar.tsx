"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { COURSE_LESSONS, courseLessonPath, type CourseLesson } from "@/lib/course";
import {
  getClientReadySnapshot,
  getCompletedSlugsSnapshot,
  getEmptyCompletedSnapshot,
  getServerReadySnapshot,
  subscribeCourseProgress,
} from "./course-progress-store";

type Props = {
  className?: string;
};

function continueTarget(completed: Set<string>): CourseLesson {
  const nextIncomplete = COURSE_LESSONS.find((lesson) => !completed.has(lesson.slug));
  return nextIncomplete ?? COURSE_LESSONS[0];
}

export function CourseProgressBar({ className = "" }: Props) {
  const ready = useSyncExternalStore(subscribeCourseProgress, getClientReadySnapshot, getServerReadySnapshot) === "1";
  const completedKey = useSyncExternalStore(subscribeCourseProgress, getCompletedSlugsSnapshot, getEmptyCompletedSnapshot);
  const completed = completedKey ? completedKey.split("\0").filter(Boolean) : [];

  const total = COURSE_LESSONS.length;
  const done = ready ? completed.filter((slug) => COURSE_LESSONS.some((lesson) => lesson.slug === slug)).length : 0;
  const percent = Math.round((done / total) * 100);
  const target = continueTarget(new Set(completed));
  const ctaLabel = done === 0 ? "Start Lesson 1" : done >= total ? "Review Lesson 1" : `Continue Lesson ${target.number}`;

  return (
    <section className={`rounded-[28px] border border-[#cfe0fb] bg-[#f3f8ff] p-5 sm:p-6 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#1976F3]">YOUR PROGRESS</p>
          <p className="mt-2 text-lg font-semibold tracking-tight text-[#142033]">
            {ready ? `${done} of ${total} lessons completed` : `0 of ${total} lessons completed`}
          </p>
        </div>
        <Link
          href={courseLessonPath(target.slug)}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#1976F3] px-5 text-sm font-semibold text-white"
        >
          {ctaLabel}
        </Link>
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white ring-1 ring-[#cfe0fb]">
        <div
          className="h-full rounded-full bg-[#1976F3] transition-[width] duration-500"
          style={{ width: `${ready ? percent : 0}%` }}
          role="progressbar"
          aria-valuenow={ready ? percent : 0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course progress"
        />
      </div>
    </section>
  );
}
