import { NextResponse } from "next/server";
import {
  AUDIO_BUCKET,
  audioObjectPath,
  chunkNarration,
  isAudioContentType,
  isValidAudioSlug,
  narrationFromArticle,
  type AudioContentType,
} from "@/lib/content/audio";
import { resolveNarratable } from "@/lib/content/audio-resolve";
import { getContentServiceClient } from "@/lib/content/supabase";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

// Never CDN-cache this JSON resolver: Netlify can key by path only and ignore ?type=&slug=,
// which would serve the wrong MP3 URL to every Listen button. The MP3 itself is cached in Storage.
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
  "Netlify-CDN-Cache-Control": "no-store",
};

type AudioOk = { url: string; cached: boolean };
type AudioErr = { error: string; code: string };

function audioJson<T>(body: T, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim() ?? "";
  const typeRaw = searchParams.get("type")?.trim() ?? "";

  if (!isValidAudioSlug(slug) || !isAudioContentType(typeRaw)) {
    return audioJson({ error: "Invalid slug or type.", code: "bad_request" } satisfies AudioErr, 400);
  }
  const type = typeRaw as AudioContentType;

  const article = await resolveNarratable(type, slug);
  if (!article) {
    return audioJson({ error: "Content not found.", code: "not_found" } satisfies AudioErr, 404);
  }

  const client = getContentServiceClient();
  if (!client) {
    return audioJson({ error: "Audio storage is not configured.", code: "not_configured" } satisfies AudioErr, 503);
  }
  if (!process.env.OPENAI_API_KEY) {
    return audioJson({ error: "Audio generation is not configured.", code: "not_configured" } satisfies AudioErr, 503);
  }

  const objectPath = audioObjectPath(type, slug);

  const ensured = await ensureAudioBucket(client);
  if (!ensured.ok) {
    return audioJson({ error: ensured.error, code: "storage" } satisfies AudioErr, 503);
  }

  const publicUrl = client.storage.from(AUDIO_BUCKET).getPublicUrl(objectPath).data.publicUrl;
  if (await audioExists(client, type, slug, publicUrl)) {
    return audioJson({ url: publicUrl, cached: true } satisfies AudioOk);
  }

  const narration = narrationFromArticle(article);
  if (!narration) {
    return audioJson({ error: "Article has no narratable text.", code: "empty" } satisfies AudioErr, 422);
  }

  let mp3: ArrayBuffer;
  try {
    mp3 = await synthesizeSpeech(narration);
  } catch (error) {
    const message = error instanceof Error ? error.message : "OpenAI TTS failed.";
    return audioJson({ error: message, code: "openai" } satisfies AudioErr, 502);
  }

  const upload = await client.storage.from(AUDIO_BUCKET).upload(objectPath, mp3, {
    contentType: "audio/mpeg",
    cacheControl: "31536000",
    upsert: true,
  });

  if (upload.error) {
    // Race: another request may have uploaded first — serve public URL if present.
    const retry = await fetch(publicUrl, { method: "HEAD", signal: AbortSignal.timeout(8_000) }).catch(() => null);
    if (retry?.ok) {
      return audioJson({ url: publicUrl, cached: true } satisfies AudioOk);
    }
    return audioJson({ error: upload.error.message, code: "storage" } satisfies AudioErr, 503);
  }

  return audioJson({ url: publicUrl, cached: false } satisfies AudioOk);
}

type ServiceClient = NonNullable<ReturnType<typeof getContentServiceClient>>;

async function ensureAudioBucket(client: ServiceClient) {
  const listed = await client.storage.listBuckets();
  if (listed.error) return { ok: false as const, error: listed.error.message };
  const exists = listed.data?.some((bucket) => bucket.name === AUDIO_BUCKET);
  if (exists) return { ok: true as const };

  const created = await client.storage.createBucket(AUDIO_BUCKET, {
    public: true,
    fileSizeLimit: 52_428_800,
    allowedMimeTypes: ["audio/mpeg", "audio/mp3"],
  });
  if (created.error && !/already exists|duplicate/i.test(created.error.message)) {
    return { ok: false as const, error: created.error.message };
  }
  return { ok: true as const };
}

async function audioExists(client: ServiceClient, type: AudioContentType, slug: string, publicUrl: string) {
  const listed = await client.storage.from(AUDIO_BUCKET).list(type, { search: `${slug}.mp3`, limit: 20 });
  if (listed.data?.some((file) => file.name === `${slug}.mp3`)) return true;

  const head = await fetch(publicUrl, { method: "HEAD", signal: AbortSignal.timeout(8_000) }).catch(() => null);
  return Boolean(head?.ok);
}

async function synthesizeSpeech(text: string): Promise<ArrayBuffer> {
  const chunks = chunkNarration(text);
  const parts: ArrayBuffer[] = [];
  for (const chunk of chunks) {
    parts.push(await requestTtsChunk(chunk));
  }
  if (parts.length === 1) return parts[0];
  const total = parts.reduce((sum, part) => sum + part.byteLength, 0);
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    merged.set(new Uint8Array(part), offset);
    offset += part.byteLength;
  }
  return merged.buffer;
}

async function requestTtsChunk(input: string): Promise<ArrayBuffer> {
  const base = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const response = await fetch(`${base}/audio/speech`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: "tts-1",
      voice: "onyx",
      input,
      response_format: "mp3",
    }),
    signal: AbortSignal.timeout(45_000),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
    throw new Error(`OpenAI TTS ${response.status}: ${body?.error?.message ?? response.statusText}`);
  }

  return response.arrayBuffer();
}
