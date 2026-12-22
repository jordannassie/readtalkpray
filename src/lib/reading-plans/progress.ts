/** localStorage key for Bible reading-plan progress. Client-only. */
export const READING_PLAN_PROGRESS_KEY = "rtp-reading-plan-progress-v1";

export type ReadingPlanProgressState = {
  /** planSlug -> completed day numbers */
  plans: Record<string, number[]>;
  updatedAt: string;
};

export function emptyReadingPlanProgress(): ReadingPlanProgressState {
  return { plans: {}, updatedAt: new Date().toISOString() };
}

export function readReadingPlanProgress(): ReadingPlanProgressState {
  if (typeof window === "undefined") return emptyReadingPlanProgress();
  try {
    const raw = window.localStorage.getItem(READING_PLAN_PROGRESS_KEY);
    if (!raw) return emptyReadingPlanProgress();
    const parsed = JSON.parse(raw) as Partial<ReadingPlanProgressState>;
    const plans: Record<string, number[]> = {};
    if (parsed.plans && typeof parsed.plans === "object") {
      for (const [slug, days] of Object.entries(parsed.plans)) {
        if (!Array.isArray(days)) continue;
        plans[slug] = [...new Set(days.filter((day): day is number => Number.isInteger(day) && day > 0))];
      }
    }
    return {
      plans,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return emptyReadingPlanProgress();
  }
}

export function writeReadingPlanProgress(state: ReadingPlanProgressState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(READING_PLAN_PROGRESS_KEY, JSON.stringify(state));
}

export function completedDaysForPlan(planSlug: string, state = readReadingPlanProgress()) {
  return state.plans[planSlug] ?? [];
}

export function isDayComplete(planSlug: string, day: number, state = readReadingPlanProgress()) {
  return completedDaysForPlan(planSlug, state).includes(day);
}

export function setDayComplete(planSlug: string, day: number, complete: boolean) {
  const current = readReadingPlanProgress();
  const existing = completedDaysForPlan(planSlug, current);
  const nextDays = complete
    ? [...new Set([...existing, day])].sort((a, b) => a - b)
    : existing.filter((item) => item !== day);
  const next: ReadingPlanProgressState = {
    plans: { ...current.plans, [planSlug]: nextDays },
    updatedAt: new Date().toISOString(),
  };
  writeReadingPlanProgress(next);
  return next;
}

export function planPercentComplete(planSlug: string, dayCount: number, state = readReadingPlanProgress()) {
  if (dayCount <= 0) return 0;
  const done = completedDaysForPlan(planSlug, state).filter((day) => day >= 1 && day <= dayCount).length;
  return Math.round((done / dayCount) * 100);
}
