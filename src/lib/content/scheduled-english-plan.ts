/** Ramp English publishing until at least this many EN articles are published in the DB. */
export const ENGLISH_BURST_TARGET = 10_000;
/** Steady-state gap ≈ 16 English articles/day (24h / 16 ≈ 90m; 85m keeps a small buffer). */
export const ENGLISH_STEADY_GAP_MS = 85 * 60 * 1000;

export type ScheduledEnglishPlan = {
  mode: "burst" | "steady" | "noop";
  articlesToRun: 0 | 1;
  publishedEn: number;
  lastPublishedAt: string | null;
  reason: string;
};

/**
 * Decide burst (1/tick ≈ 96/day while under 10k), steady (1 if ≥85m since last publish ≈ 16/day), or noop.
 * Pure — safe for unit tests. Cron fires every 15 minutes (96 ticks/day); one article per tick avoids timeouts.
 */
export function planScheduledEnglishRun(
  publishedEn: number,
  lastPublishedAt: string | null,
  nowMs = Date.now(),
): ScheduledEnglishPlan {
  if (publishedEn < ENGLISH_BURST_TARGET) {
    return {
      mode: "burst",
      articlesToRun: 1,
      publishedEn,
      lastPublishedAt,
      reason: `Burst mode: published_en=${publishedEn} < ${ENGLISH_BURST_TARGET}; run 1 English article.`,
    };
  }

  if (!lastPublishedAt) {
    return {
      mode: "steady",
      articlesToRun: 1,
      publishedEn,
      lastPublishedAt,
      reason: `Steady-state: published_en=${publishedEn} but no published_at; run 1 English article.`,
    };
  }

  const ageMs = nowMs - new Date(lastPublishedAt).getTime();
  if (Number.isNaN(ageMs) || ageMs >= ENGLISH_STEADY_GAP_MS) {
    const minutes = Number.isNaN(ageMs) ? "unknown" : String(Math.floor(ageMs / 60_000));
    return {
      mode: "steady",
      articlesToRun: 1,
      publishedEn,
      lastPublishedAt,
      reason: `Steady-state: last English publish ${minutes}m ago (≥85m); run 1 article.`,
    };
  }

  return {
    mode: "noop",
    articlesToRun: 0,
    publishedEn,
    lastPublishedAt,
    reason: `Steady-state noop: last English publish ${Math.floor(ageMs / 60_000)}m ago (<85m).`,
  };
}
