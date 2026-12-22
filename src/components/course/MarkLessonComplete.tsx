"use client";

import { Check } from "lucide-react";
import { useSyncExternalStore } from "react";
import { setLessonComplete } from "@/lib/course/progress";
import {
  getClientReadySnapshot,
  getLessonCompleteSnapshot,
  getLessonIncompleteSnapshot,
  getServerReadySnapshot,
  subscribeCourseProgress,
} from "./course-progress-store";

type Props = {
  slug: string;
  className?: string;
};

export function MarkLessonComplete({ slug, className = "" }: Props) {
  const ready = useSyncExternalStore(subscribeCourseProgress, getClientReadySnapshot, getServerReadySnapshot) === "1";
  const complete =
    useSyncExternalStore(
      subscribeCourseProgress,
      () => getLessonCompleteSnapshot(slug),
      getLessonIncompleteSnapshot,
    ) === "1";

  function toggle() {
    setLessonComplete(slug, !complete);
    window.dispatchEvent(new Event("rtp-course-progress"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!ready}
      aria-pressed={complete}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition disabled:opacity-60 ${
        complete
          ? "border-[#1976F3] bg-[#e8f1ff] text-[#1565d8]"
          : "border-[#d0d5dd] bg-white text-[#142033] hover:border-[#1976F3] hover:text-[#1976F3]"
      } ${className}`}
    >
      <span
        className={`grid h-5 w-5 place-items-center rounded-full border ${
          complete ? "border-[#1976F3] bg-[#1976F3] text-white" : "border-[#d0d5dd] bg-white text-transparent"
        }`}
        aria-hidden
      >
        <Check size={12} strokeWidth={3} />
      </span>
      {complete ? "Lesson complete" : "Mark lesson complete"}
    </button>
  );
}
