import type { AnalyticsSnapshotPayload, RangeMetrics, StatsRange } from "./types";

const RANGES: StatsRange[] = ["today", "7d", "28d", "90d"];

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function emptyRange(): RangeMetrics {
  return {
    activeUsers: 0,
    newUsers: 0,
    sessions: 0,
    pageViews: 0,
    engagedSessions: 0,
    engagementRate: 0,
    avgSessionDuration: 0,
    bounceRate: 0,
    eventCount: 0,
    keyEvents: 0,
  };
}

function normalizeRange(raw: Record<string, unknown> | undefined): RangeMetrics {
  return {
    activeUsers: asNumber(raw?.activeUsers),
    newUsers: asNumber(raw?.newUsers),
    sessions: asNumber(raw?.sessions),
    pageViews: asNumber(raw?.pageViews),
    engagedSessions: asNumber(raw?.engagedSessions),
    engagementRate: asNumber(raw?.engagementRate),
    avgSessionDuration: asNumber(raw?.avgSessionDuration),
    bounceRate: asNumber(raw?.bounceRate),
    eventCount: asNumber(raw?.eventCount),
    keyEvents: asNumber(raw?.keyEvents),
  };
}

/** Defensive parse so a partial/future payload shape still renders. */
export function normalizePayload(raw: unknown): AnalyticsSnapshotPayload | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Record<string, unknown>;
  const rangesRaw =
    data.ranges && typeof data.ranges === "object" ? (data.ranges as Record<string, Record<string, unknown>>) : {};
  const realtimeRaw =
    data.realtime && typeof data.realtime === "object" ? (data.realtime as Record<string, unknown>) : {};
  const ministryRaw =
    data.ministryImpact && typeof data.ministryImpact === "object"
      ? (data.ministryImpact as Record<string, unknown>)
      : {};
  const byCountry = Array.isArray(realtimeRaw.byCountry) ? realtimeRaw.byCountry : [];

  const ranges = {} as Record<StatsRange, RangeMetrics>;
  for (const key of RANGES) {
    ranges[key] = rangesRaw[key] ? normalizeRange(rangesRaw[key]) : emptyRange();
  }

  return {
    propertyId: asString(data.propertyId),
    measurementId: asString(data.measurementId, "G-J8QQXT6WRM"),
    timeZone: asString(data.timeZone, "America/Chicago"),
    realtime: {
      activeUsers: asNumber(realtimeRaw.activeUsers),
      screenPageViews: asNumber(realtimeRaw.screenPageViews),
      byCountry: byCountry.map((row) => {
        const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
        return {
          country: asString(item.country, "(other)"),
          activeUsers: asNumber(item.activeUsers),
        };
      }),
    },
    ranges,
    daily: (Array.isArray(data.daily) ? data.daily : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        date: asString(item.date),
        activeUsers: asNumber(item.activeUsers),
        sessions: asNumber(item.sessions),
        pageViews: asNumber(item.pageViews),
      };
    }),
    ministryImpact: {
      start_group_click: asNumber(ministryRaw.start_group_click),
      host_form_submit: asNumber(ministryRaw.host_form_submit),
    },
    channels: (Array.isArray(data.channels) ? data.channels : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        channel: asString(item.channel, "Unknown"),
        sessions: asNumber(item.sessions),
        activeUsers: asNumber(item.activeUsers),
      };
    }),
    sources: (Array.isArray(data.sources) ? data.sources : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        sourceMedium: asString(item.sourceMedium, "(not set)"),
        sessions: asNumber(item.sessions),
        activeUsers: asNumber(item.activeUsers),
      };
    }),
    topPages: (Array.isArray(data.topPages) ? data.topPages : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        path: asString(item.path, "/"),
        title: asString(item.title, ""),
        views: asNumber(item.views),
        users: asNumber(item.users),
      };
    }),
    countries: (Array.isArray(data.countries) ? data.countries : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        country: asString(item.country, "(other)"),
        users: asNumber(item.users),
        sessions: asNumber(item.sessions),
      };
    }),
    cities: (Array.isArray(data.cities) ? data.cities : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        city: asString(item.city, "(not set)") || "(not set)",
        country: asString(item.country, ""),
        users: asNumber(item.users),
      };
    }),
    languages: (Array.isArray(data.languages) ? data.languages : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        language: asString(item.language, "(not set)"),
        users: asNumber(item.users),
      };
    }),
    devices: (Array.isArray(data.devices) ? data.devices : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        device: asString(item.device, "unknown"),
        users: asNumber(item.users),
        sessions: asNumber(item.sessions),
      };
    }),
    events: (Array.isArray(data.events) ? data.events : []).map((row) => {
      const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
      return {
        eventName: asString(item.eventName, "event"),
        eventCount: asNumber(item.eventCount),
        users: asNumber(item.users),
      };
    }),
  };
}
