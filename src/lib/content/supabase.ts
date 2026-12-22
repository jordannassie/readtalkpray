import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseAnonKey, getSupabaseUrl, isSupabaseConfigured } from "../supabase/env";
import type {
  ArticleStatus,
  CalendarStatus,
  ContentArticleRow,
  ContentCalendarRow,
  ContentGenerationLogRow,
  ContentSettingsRow,
  ContentTopicRow,
} from "./types";

// No next/* imports here: the Netlify background function bundles this module too.

export const DEFAULT_LOCALE = "en";

export const DEFAULT_SETTINGS: Pick<ContentSettingsRow, "auto_publish" | "model"> = {
  auto_publish: false,
  model: "gpt-4o-mini",
};

function clientOptions() {
  return {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    // supabase-js throws on Node 20 without a global WebSocket, even though nothing here uses realtime.
    ...(typeof WebSocket === "undefined" ? { realtime: { transport: class {} as unknown as typeof WebSocket } } : {}),
  };
}

export function getContentPublicClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  return createClient(getSupabaseUrl(), getSupabaseAnonKey(), clientOptions());
}

/** Bypasses RLS. Only call after checking an admin session or the generation secret. */
export function getContentServiceClient(): SupabaseClient | null {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey || !getSupabaseUrl()) return null;
  return createClient(getSupabaseUrl(), serviceKey, clientOptions());
}

export function isMissingContentTable(error: { code?: string; message?: string } | null | undefined) {
  if (!error) return false;
  return error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message ?? "");
}

export async function listPublishedArticlesFromDb(locale = DEFAULT_LOCALE): Promise<ContentArticleRow[]> {
  const client = getContentPublicClient();
  if (!client) return [];
  try {
    const { data, error } = await client
      .from("rtp_content_articles")
      .select("*")
      .eq("status", "published")
      .eq("locale", locale)
      .order("published_at", { ascending: false });
    return error ? [] : ((data ?? []) as ContentArticleRow[]);
  } catch {
    return [];
  }
}

export async function getPublishedArticleFromDb(slug: string, locale = DEFAULT_LOCALE): Promise<ContentArticleRow | null> {
  const client = getContentPublicClient();
  if (!client) return null;
  try {
    const { data, error } = await client
      .from("rtp_content_articles")
      .select("*")
      .eq("status", "published")
      .eq("locale", locale)
      .eq("slug", slug)
      .maybeSingle();
    return error ? null : (data as ContentArticleRow | null);
  } catch {
    return null;
  }
}

export async function listTopicsFromDb(locale = DEFAULT_LOCALE): Promise<ContentTopicRow[]> {
  const client = getContentPublicClient();
  if (!client) return [];
  try {
    const { data, error } = await client
      .from("rtp_content_topics")
      .select("*")
      .eq("locale", locale)
      .order("sort_order", { ascending: true });
    return error ? [] : ((data ?? []) as ContentTopicRow[]);
  } catch {
    return [];
  }
}

export async function getSettings(): Promise<Pick<ContentSettingsRow, "auto_publish" | "model">> {
  const client = getContentServiceClient();
  if (!client) return DEFAULT_SETTINGS;
  try {
    const { data, error } = await client.from("rtp_content_settings").select("auto_publish, model").eq("id", 1).maybeSingle();
    if (error || !data) return DEFAULT_SETTINGS;
    return { auto_publish: Boolean(data.auto_publish), model: data.model || DEFAULT_SETTINGS.model };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function updateSettings(patch: Partial<Pick<ContentSettingsRow, "auto_publish" | "model">>) {
  const client = getContentServiceClient();
  if (!client) return false;
  const { error } = await client
    .from("rtp_content_settings")
    .upsert({ id: 1, ...patch, updated_at: new Date().toISOString() });
  return !error;
}

export async function listCalendar(
  options: { status?: CalendarStatus; locale?: string; limit?: number } = {},
): Promise<{ items: ContentCalendarRow[]; error: string | null; missing: boolean }> {
  const client = getContentServiceClient();
  if (!client) return { items: [], error: "SUPABASE_SERVICE_ROLE_KEY is not set.", missing: false };
  let query = client
    .from("rtp_content_calendar")
    .select("*")
    .eq("locale", options.locale ?? DEFAULT_LOCALE)
    .order("priority", { ascending: true })
    .order("created_at", { ascending: true })
    .limit(options.limit ?? 200);
  if (options.status) query = query.eq("status", options.status);
  const { data, error } = await query;
  if (error) return { items: [], error: error.message, missing: isMissingContentTable(error) };
  return { items: (data ?? []) as ContentCalendarRow[], error: null, missing: false };
}

export async function updateCalendarStatus(id: string, status: CalendarStatus): Promise<ContentCalendarRow | null> {
  const client = getContentServiceClient();
  if (!client) return null;
  const { data, error } = await client
    .from("rtp_content_calendar")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("*")
    .maybeSingle();
  return error ? null : (data as ContentCalendarRow | null);
}

export async function listArticlesByStatus(statuses: ArticleStatus[], limit = 50): Promise<ContentArticleRow[]> {
  const client = getContentServiceClient();
  if (!client) return [];
  const { data, error } = await client
    .from("rtp_content_articles")
    .select("*")
    .in("status", statuses)
    .order("updated_at", { ascending: false })
    .limit(limit);
  return error ? [] : ((data ?? []) as ContentArticleRow[]);
}

export async function listRecentGenerationLogs(limit = 20): Promise<Omit<ContentGenerationLogRow, "payload" | "locale">[]> {
  const client = getContentServiceClient();
  if (!client) return [];
  const { data, error } = await client
    .from("rtp_content_generation_log")
    .select("id, calendar_id, slug, model, status, attempt, error, quality_notes, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  return error ? [] : ((data ?? []) as Omit<ContentGenerationLogRow, "payload" | "locale">[]);
}
