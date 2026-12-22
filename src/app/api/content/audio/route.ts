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
import { getPublishedArticle } from "@/lib/content/store";
import { getContentServiceClient } from "@/lib/content/supabase";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const CACHE_CONTROL = "public, max-age=31536000, immutable";

type AudioOk = { url: string; cached: boolean };
type AudioErr = { error: string; code: string };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim() ?? "";
  const typeRaw = searchParams.get("type")?.trim() ?? "";

  if (!isValidAudioSlug(slug) || !isAudioContentType(typeRaw)) {
    return NextResponse.json({ error: "Invalid slug or type.", code: "bad_request" } satisfies AudioErr, { status: 400 });
  }
  const type = typeRaw as AudioContentType;

  const article = await getPublishedArticle(slug, { contentType: type });
  if (!article) {
    return NextResponse.json({ error: "Article not found.", code: "not_found" } satisfies AudioErr, { status: 404 });
  }

  const client = getContentServiceClient();
  if (!client) {
    return NextResponse.json(
      { error: "Audio storage is not configured.", code: "not_configured" } satisfies AudioErr,
      { status: 503 },
    );
  }
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "Audio generation is not configured.", code: "not_configured" } satisfies AudioErr,
      { status: 503 },
    );
  }

  const objectPath = audioObjectPath(type, slug);

  const ensured = await ensureAudioBucket(client);
  if (!ensured.ok) {
    return NextResponse.json({ error: ensured.error, code: "storage" } satisfies AudioErr, { status: 503 });
  }

  const publicUrl = client.storage.from(AUDIO_BUCKET).getPublicUrl(objectPath).data.publicUrl;
  if (await audioExists(client, type, slug, publicUrl)) {
    return NextResponse.json({ url: publicUrl, cached: true } satisfies AudioOk);
  }

  const narration = narrationFromArticle(article);
  if (!narration) {
    return NextResponse.json({ error: "Article has no narratable text.", code: "empty" } satisfies AudioErr, {
      status: 422,
    });
  }

  let mp3: ArrayBuffer;
  try {
    mp3 = await synthesizeSpeech(narration);
  } catch (error) {
    const message = error instanceof Error ? error.message : "OpenAI TTS failed.";
    return NextResponse.json({ error: message, code: "openai" } satisfies AudioErr, { status: 502 });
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
      return NextResponse.json({ url: publicUrl, cached: true } satisfies AudioOk);
    }
    return NextResponse.json({ error: upload.error.message, code: "storage" } satisfies AudioErr, { status: 503 });
  }

  return NextResponse.json({ url: publicUrl, cached: false } satisfies AudioOk, {
    headers: { "Cache-Control": CACHE_CONTROL },
  });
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
