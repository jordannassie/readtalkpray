"use client";

import { useSyncExternalStore } from "react";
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
  className?: string;
};

export function PlanProgressBadge({ planSlug, dayCount, className = "" }: Props) {
  const ready = useSyncExternalStore(subscribeReadingPlanProgress, getClientReadySnapshot, getServerReadySnapshot) === "1";
  const snapshot = useSyncExternalStore(
    subscribeReadingPlanProgress,
    () => getPlanProgressSnapshot(planSlug, dayCount),
    getEmptyPlanProgressSnapshot,
  );
  const percent = ready ? Number(snapshot.split(":")[0] || 0) : 0;
  const done = ready ? (snapshot.split(":")[1] || "").split(",").filter(Boolean).length : 0;

  if (!ready || done === 0) {
    return (
      <span className={`inline-flex items-center rounded-full bg-[#e8f1ff] px-2.5 py-1 text-xs font-semibold text-[#1565d8] ${className}`}>
        Not started
      </span>
    );
  }

  if (percent >= 100) {
    return (
      <span className={`inline-flex items-center rounded-full bg-[#1976F3] px-2.5 py-1 text-xs font-semibold text-white ${className}`}>
        Complete
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center rounded-full bg-[#e8f1ff] px-2.5 py-1 text-xs font-semibold text-[#1565d8] ${className}`}>
      {percent}% complete
    </span>
  );
}
