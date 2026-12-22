/** localStorage key for free course completion. Client-only. */
export const COURSE_PROGRESS_KEY = "rtp-course-progress-v1";

export type CourseProgressState = {
  completed: string[];
  updatedAt: string;
};

export function emptyCourseProgress(): CourseProgressState {
  return { completed: [], updatedAt: new Date().toISOString() };
}

export function readCourseProgress(): CourseProgressState {
  if (typeof window === "undefined") return emptyCourseProgress();
  try {
    const raw = window.localStorage.getItem(COURSE_PROGRESS_KEY);
    if (!raw) return emptyCourseProgress();
    const parsed = JSON.parse(raw) as Partial<CourseProgressState>;
    const completed = Array.isArray(parsed.completed)
      ? parsed.completed.filter((slug): slug is string => typeof slug === "string")
      : [];
    return {
      completed: [...new Set(completed)],
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return emptyCourseProgress();
  }
}

export function writeCourseProgress(state: CourseProgressState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(COURSE_PROGRESS_KEY, JSON.stringify(state));
}

export function isLessonComplete(slug: string, state = readCourseProgress()) {
  return state.completed.includes(slug);
}

export function setLessonComplete(slug: string, complete: boolean) {
  const current = readCourseProgress();
  const completed = complete
    ? [...new Set([...current.completed, slug])]
    : current.completed.filter((item) => item !== slug);
  const next: CourseProgressState = { completed, updatedAt: new Date().toISOString() };
  writeCourseProgress(next);
  return next;
}
