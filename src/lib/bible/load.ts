// Server only. Kept apart from chapter.ts, which the client BibleReader imports.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { chapterFile, type WebVerse } from "./chapter";

/** Reads one chapter from public/bible/web. Returns null when the file is missing or unreadable. */
export async function loadChapterVerses(order: number, chapter: number): Promise<WebVerse[] | null> {
  if (!Number.isInteger(order) || !Number.isInteger(chapter) || order < 1 || chapter < 1) return null;
  const file = path.basename(chapterFile(order, chapter));
  try {
    const data: unknown = JSON.parse(await readFile(path.join(process.cwd(), "public", "bible", "web", file), "utf8"));
    return Array.isArray(data) && data.length ? (data as WebVerse[]) : null;
  } catch {
    return null;
  }
}
