export type StatsRange = "today" | "7d" | "28d" | "90d";

export type RangeMetrics = {
  activeUsers: number;
  newUsers: number;
  sessions: number;
  pageViews: number;
  engagedSessions: number;
  engagementRate: number;
  avgSessionDuration: number;
  bounceRate: number;
  eventCount: number;
  keyEvents: number;
};

export type DailyPoint = {
  date: string;
  activeUsers: number;
  sessions: number;
  pageViews: number;
};

export type ChartMetric = "pageViews" | "activeUsers" | "sessions";

/** Exact payload shape stored in `site_analytics_snapshots.payload`. */
export interface AnalyticsSnapshotPayload {
  propertyId: string;
  measurementId: string;
  timeZone: string;
  realtime: {
    activeUsers: number;
    screenPageViews: number;
    byCountry: Array<{ country: string; activeUsers: number }>;
  };
  ranges: Record<StatsRange, RangeMetrics>;
  daily: DailyPoint[];
  ministryImpact: {
    start_group_click: number;
    host_form_submit: number;
  };
  channels: Array<{ channel: string; sessions: number; activeUsers: number }>;
  sources: Array<{ sourceMedium: string; sessions: number; activeUsers: number }>;
  topPages: Array<{ path: string; title: string; views: number; users: number }>;
  countries: Array<{ country: string; users: number; sessions: number }>;
  cities: Array<{ city: string; country: string; users: number }>;
  languages: Array<{ language: string; users: number }>;
  devices: Array<{ device: string; users: number; sessions: number }>;
  events: Array<{ eventName: string; eventCount: number; users: number }>;
}

export type ContentEngineCounts = {
  publishedEn: number | null;
  queuedEn: number | null;
};

export type StatsSnapshotResponse = {
  ok: boolean;
  payload: AnalyticsSnapshotPayload | null;
  updatedAt: string | null;
  measurementId: string | null;
  propertyId: string | null;
  content: ContentEngineCounts;
  error?: string;
};
