import { COURSE_PROGRESS_KEY, isLessonComplete, readCourseProgress } from "@/lib/course/progress";

export function subscribeCourseProgress(onChange: () => void) {
  const handle = (event: Event) => {
    if (event.type === "storage" && (event as StorageEvent).key && (event as StorageEvent).key !== COURSE_PROGRESS_KEY) {
      return;
    }
    onChange();
  };
  window.addEventListener("storage", handle);
  window.addEventListener("rtp-course-progress", handle);
  return () => {
    window.removeEventListener("storage", handle);
    window.removeEventListener("rtp-course-progress", handle);
  };
}

export function getCompletedSlugsSnapshot() {
  return readCourseProgress().completed.join("\0");
}

export function getEmptyCompletedSnapshot() {
  return "";
}

export function getLessonCompleteSnapshot(slug: string) {
  return isLessonComplete(slug) ? "1" : "0";
}

export function getLessonIncompleteSnapshot() {
  return "0";
}

export function getClientReadySnapshot() {
  return "1";
}

export function getServerReadySnapshot() {
  return "0";
}
