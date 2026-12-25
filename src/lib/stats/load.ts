import { getContentPublicClient, getContentServiceClient, isMissingContentTable } from "@/lib/content/supabase";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { normalizePayload } from "./normalize";
import type { ContentEngineCounts, StatsSnapshotResponse } from "./types";

const SNAPSHOT_ID = "main";
const ENGLISH_LOCALE = "en";

async function fetchPublishedEnglishCount(): Promise<number | null> {
  const client = getContentPublicClient();
  if (!client) return null;
  try {
    const { count, error } = await client
      .from("rtp_content_articles")
      .select("id", { count: "exact", head: true })
      .eq("locale", ENGLISH_LOCALE)
      .eq("status", "published");
    if (error) {
      if (isMissingContentTable(error)) return null;
      return null;
    }
    return count ?? 0;
  } catch {
    return null;
  }
}

async function fetchQueuedEnglishCount(): Promise<number | null> {
  // Prefer the public SECURITY DEFINER RPC (no calendar row leakage).
  const publicClient = getContentPublicClient();
  if (publicClient) {
    try {
      const { data, error } = await publicClient.rpc("rtp_queued_english_count");
      if (!error && (typeof data === "number" || typeof data === "string")) {
        const n = Number(data);
        if (Number.isFinite(n)) return n;
      }
    } catch {
      // Fall through to service-role path.
    }
  }

  const service = getContentServiceClient();
  if (!service) return null;
  try {
    const { count, error } = await service
      .from("rtp_content_calendar")
      .select("id", { count: "exact", head: true })
      .eq("locale", ENGLISH_LOCALE)
      .eq("status", "queued");
    if (error) {
      if (isMissingContentTable(error)) return null;
      return null;
    }
    return count ?? 0;
  } catch {
    return null;
  }
}

export async function loadContentEngineCounts(): Promise<ContentEngineCounts> {
  const [publishedEn, queuedEn] = await Promise.all([fetchPublishedEnglishCount(), fetchQueuedEnglishCount()]);
  return { publishedEn, queuedEn };
}

export async function loadStatsSnapshot(): Promise<StatsSnapshotResponse> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      payload: null,
      updatedAt: null,
      measurementId: null,
      propertyId: null,
      content: { publishedEn: null, queuedEn: null },
      error: "Supabase is not configured.",
    };
  }

  const client = getContentPublicClient();
  if (!client) {
    return {
      ok: false,
      payload: null,
      updatedAt: null,
      measurementId: null,
      propertyId: null,
      content: { publishedEn: null, queuedEn: null },
      error: "Supabase is not configured.",
    };
  }

  const contentPromise = loadContentEngineCounts();

  try {
    const [{ data, error }, content] = await Promise.all([
      client
        .from("site_analytics_snapshots")
        .select("payload, updated_at, measurement_id, property_id")
        .eq("id", SNAPSHOT_ID)
        .maybeSingle(),
      contentPromise,
    ]);

    if (error) {
      return {
        ok: false,
        payload: null,
        updatedAt: null,
        measurementId: null,
        propertyId: null,
        content,
        error: error.message,
      };
    }
    if (!data) {
      return {
        ok: false,
        payload: null,
        updatedAt: null,
        measurementId: null,
        propertyId: null,
        content,
        error: "No analytics snapshot found.",
      };
    }

    const payload = normalizePayload(data.payload);
    return {
      ok: Boolean(payload),
      payload,
      updatedAt: typeof data.updated_at === "string" ? data.updated_at : null,
      measurementId: typeof data.measurement_id === "string" ? data.measurement_id : payload?.measurementId ?? null,
      propertyId: typeof data.property_id === "string" ? data.property_id : payload?.propertyId ?? null,
      content,
      error: payload ? undefined : "Analytics snapshot payload is empty or invalid.",
    };
  } catch (err) {
    const content = await contentPromise.catch(() => ({ publishedEn: null, queuedEn: null }));
    return {
      ok: false,
      payload: null,
      updatedAt: null,
      measurementId: null,
      propertyId: null,
      content,
      error: err instanceof Error ? err.message : "Unable to load analytics.",
    };
  }
}
