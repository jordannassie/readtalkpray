import { getCourseLesson, courseLessonNarratable } from "@/lib/course";
import { getHelpTopic, helpTopicNarratable } from "@/lib/help";
import { getPublishedArticle } from "@/lib/content/store";
import type { AudioContentType, NarratableContent } from "./audio";

/** Resolve narratable text for TTS by content type and slug. */
export async function resolveNarratable(
  type: AudioContentType,
  slug: string,
): Promise<NarratableContent | null> {
  if (type === "course") {
    const lesson = getCourseLesson(slug);
    return lesson ? courseLessonNarratable(lesson) : null;
  }
  if (type === "help") {
    const topic = getHelpTopic(slug);
    return topic ? helpTopicNarratable(topic) : null;
  }
  return getPublishedArticle(slug, { contentType: type === "blog" ? "blog" : "christianity" });
}
