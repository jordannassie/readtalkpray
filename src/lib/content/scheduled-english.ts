import type { SupabaseClient } from "@supabase/supabase-js";
import { isAiAutomationEnabled } from "./automation";
import { generateContent, generationConfigError, type GenerateOptions, type GenerateResult } from "./generate";
import { planScheduledEnglishRun, type ScheduledEnglishPlan } from "./scheduled-english-plan";
import { DEFAULT_LOCALE, getContentServiceClient, isMissingContentTable } from "./supabase";

export {
  ENGLISH_BURST_TARGET,
  ENGLISH_STEADY_GAP_MS,
  planScheduledEnglishRun,
  type ScheduledEnglishPlan,
} from "./scheduled-english-plan";

const ENGLISH_LOCALE = "en";

export type ScheduledEnglishResult = {
  ok: true;
  plan: ScheduledEnglishPlan;
  results: GenerateResult[];
};

export type ScheduledEnglishFailure = {
  ok: false;
  code: "not_configured" | "database";
  error: string;
  plan?: ScheduledEnglishPlan;
};

/** Count published English articles and the newest publish timestamp. */
export async function getPublishedEnglishStats(
  client: SupabaseClient,
): Promise<{ publishedEn: number; lastPublishedAt: string | null } | { error: string }> {
  const { count, error: countError } = await client
    .from("rtp_content_articles")
    .select("id", { count: "exact", head: true })
    .eq("locale", ENGLISH_LOCALE)
    .eq("status", "published");
  if (countError) {
    const hint = isMissingContentTable(countError) ? " Run supabase/content.sql first." : "";
    return { error: `${countError.message}.${hint}` };
  }

  const { data: latest, error: latestError } = await client
    .from("rtp_content_articles")
    .select("published_at")
    .eq("locale", ENGLISH_LOCALE)
    .eq("status", "published")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (latestError) {
    const hint = isMissingContentTable(latestError) ? " Run supabase/content.sql first." : "";
    return { error: `${latestError.message}.${hint}` };
  }

  return {
    publishedEn: count ?? 0,
    lastPublishedAt: (latest?.published_at as string | null | undefined) ?? null,
  };
}

/**
 * Netlify cron entrypoint: English-only generation.
 * Burst: 1 article per 15-minute tick (~96/day) while published_en < 10_000.
 * Steady-state: 1 every ≥85 minutes (~16/day) once the target is met.
 * Respects auto_publish inside generateContent (pending vs published).
 * One article per run keeps each tick inside the 15-minute background limit.
 */
export async function runScheduledEnglishGeneration(
  options: Pick<GenerateOptions, "revalidate"> & { budgetMsPerArticle?: number },
): Promise<ScheduledEnglishResult | ScheduledEnglishFailure> {
  // Cost kill switch: scheduled OpenAI runs only when AI_AUTOMATION_ENABLED=true.
  if (!isAiAutomationEnabled()) {
    return {
      ok: true,
      plan: {
        mode: "noop",
        articlesToRun: 0,
        publishedEn: 0,
        lastPublishedAt: null,
        reason: "AI automation disabled (set AI_AUTOMATION_ENABLED=true to resume scheduled generation).",
      },
      results: [],
    };
  }

  const configError = generationConfigError();
  const client = getContentServiceClient();
  if (configError || !client) {
    return { ok: false, code: "not_configured", error: configError ?? "Supabase is not configured." };
  }

  const stats = await getPublishedEnglishStats(client);
  if ("error" in stats) return { ok: false, code: "database", error: stats.error };

  const plan = planScheduledEnglishRun(stats.publishedEn, stats.lastPublishedAt);
  if (plan.articlesToRun === 0) {
    return { ok: true, plan, results: [] };
  }

  // Single article per tick: ~12 min budget with headroom under the 15-minute background limit.
  const budgetMsPerArticle = options.budgetMsPerArticle ?? 12 * 60_000;
  const results: GenerateResult[] = [];

  for (let i = 0; i < plan.articlesToRun; i += 1) {
    const result = await generateContent({
      locale: DEFAULT_LOCALE,
      budgetMs: budgetMsPerArticle,
      revalidate: options.revalidate,
    });
    results.push(result);
    if (!result.ok && (result.code === "empty_queue" || result.code === "not_configured" || result.code === "database")) {
      break;
    }
  }

  return { ok: true, plan, results };
}
