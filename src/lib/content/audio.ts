export const AUDIO_BUCKET = "article-audio";
export const AUDIO_TYPES = ["christianity", "blog", "course", "help", "people", "prayers"] as const;
export type AudioContentType = (typeof AUDIO_TYPES)[number];

/** Fields the TTS narrator needs — articles, lessons, and help guides all map here. */
export type NarratableContent = {
  title: string;
  answerSummary?: string | null;
  intro?: string | null;
  sections?: { heading: string; paragraphs: string[] }[] | null;
  paragraphs?: string[] | null;
  bodyMarkdown?: string | null;
};

/** OpenAI TTS input limit per request. Leave a little headroom for safety. */
export const TTS_CHUNK_LIMIT = 4000;

const SLUG_RE = /^[a-z0-9-]{1,120}$/;

export function isAudioContentType(value: string): value is AudioContentType {
  return (AUDIO_TYPES as readonly string[]).includes(value);
}

export function isValidAudioSlug(value: string) {
  return SLUG_RE.test(value);
}

export function audioObjectPath(type: AudioContentType, slug: string) {
  return `${type}/${slug}.mp3`;
}

/** Strip markdown/HTML and collapse whitespace for narration. */
export function stripToPlainText(value: string) {
  return value
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/<\/?[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[*_~>#]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function narrationFromArticle(article: NarratableContent) {
  const parts: string[] = [article.title];
  const summary = article.answerSummary?.trim();
  if (summary) parts.push(summary);
  const intro = article.intro?.trim();
  if (intro && intro !== summary) parts.push(intro);

  if (article.sections?.length) {
    for (const section of article.sections) {
      if (section.heading) parts.push(section.heading);
      for (const paragraph of section.paragraphs ?? []) {
        if (paragraph.trim()) parts.push(paragraph.trim());
      }
    }
  }

  if (article.paragraphs?.length) {
    for (const paragraph of article.paragraphs) {
      if (paragraph.trim()) parts.push(paragraph.trim());
    }
  }

  if (article.bodyMarkdown?.trim()) {
    parts.push(stripToPlainText(article.bodyMarkdown));
  }

  return stripToPlainText(parts.join(". "));
}

/** Split text into chunks under the TTS limit, preferring sentence boundaries. */
export function chunkNarration(text: string, limit = TTS_CHUNK_LIMIT): string[] {
  const clean = text.trim();
  if (!clean) return [];
  if (clean.length <= limit) return [clean];

  const chunks: string[] = [];
  let remaining = clean;
  while (remaining.length > limit) {
    const window = remaining.slice(0, limit);
    const sentenceBreak = Math.max(
      window.lastIndexOf(". "),
      window.lastIndexOf("? "),
      window.lastIndexOf("! "),
      window.lastIndexOf("; "),
    );
    const spaceBreak = window.lastIndexOf(" ");
    const cut =
      sentenceBreak >= Math.floor(limit * 0.5)
        ? sentenceBreak + 1
        : spaceBreak >= Math.floor(limit * 0.4)
          ? spaceBreak
          : limit;
    chunks.push(remaining.slice(0, cut).trim());
    remaining = remaining.slice(cut).trim();
  }
  if (remaining) chunks.push(remaining);
  return chunks.filter(Boolean);
}
