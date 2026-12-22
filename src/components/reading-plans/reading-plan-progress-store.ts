import {
  READING_PLAN_PROGRESS_KEY,
  completedDaysForPlan,
  planPercentComplete,
  readReadingPlanProgress,
} from "@/lib/reading-plans";

export function subscribeReadingPlanProgress(onChange: () => void) {
  const handle = (event: Event) => {
    if (event.type === "storage" && (event as StorageEvent).key && (event as StorageEvent).key !== READING_PLAN_PROGRESS_KEY) {
      return;
    }
    onChange();
  };
  window.addEventListener("storage", handle);
  window.addEventListener("rtp-reading-plan-progress", handle);
  return () => {
    window.removeEventListener("storage", handle);
    window.removeEventListener("rtp-reading-plan-progress", handle);
  };
}

export function getClientReadySnapshot() {
  return "1";
}

export function getServerReadySnapshot() {
  return "0";
}

export function getPlanProgressSnapshot(planSlug: string, dayCount: number) {
  const state = readReadingPlanProgress();
  const days = completedDaysForPlan(planSlug, state)
    .filter((day) => day >= 1 && day <= dayCount)
    .join(",");
  const percent = planPercentComplete(planSlug, dayCount, state);
  return `${percent}:${days}`;
}

export function getEmptyPlanProgressSnapshot() {
  return "0:";
}
