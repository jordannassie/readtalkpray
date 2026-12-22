"use client";

import { Check } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  getLessonCompleteSnapshot,
  getLessonIncompleteSnapshot,
  subscribeCourseProgress,
} from "./course-progress-store";

export function LessonCompleteBadge({ slug }: { slug: string }) {
  const complete =
    useSyncExternalStore(
      subscribeCourseProgress,
      () => getLessonCompleteSnapshot(slug),
      getLessonIncompleteSnapshot,
    ) === "1";

  if (!complete) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f1ff] px-2.5 py-1 text-xs font-semibold text-[#1565d8]">
      <Check size={12} strokeWidth={3} aria-hidden />
      Completed
    </span>
  );
}
