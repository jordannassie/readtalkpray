"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Activity,
  BookOpen,
  Globe2,
  HeartHandshake,
  Languages,
  MonitorSmartphone,
  MousePointerClick,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";
import { SITE } from "@/lib/groups/seo";
import {
  formatDuration,
  formatLocalTimestamp,
  formatNumber,
  formatPercent,
  formatRelativeTime,
  shareOf,
  titleCaseDevice,
} from "@/lib/stats/format";
import { ENGLISH_ARTICLE_TARGET } from "@/lib/stats/constants";
import type {
  AnalyticsSnapshotPayload,
  ChartMetric,
  ContentEngineCounts,
  StatsRange,
  StatsSnapshotResponse,
} from "@/lib/stats/types";
import { CHART_METRICS, DailyTrafficChart } from "./DailyTrafficChart";

const RANGE_OPTIONS: Array<{ id: StatsRange; label: string }> = [
  { id: "today", label: "Today" },
  { id: "7d", label: "7D" },
  { id: "28d", label: "28D" },
  { id: "90d", label: "90D" },
];

const MINISTRY_EVENTS = [
  {
    key: "start_group_click" as const,
    label: "Start a Group Clicks",
    icon: Users,
    accent: "#1976F3",
  },
  {
    key: "host_form_submit" as const,
    label: "Bible Study Host Requests",
    icon: HeartHandshake,
    accent: "#16a34a",
  },
];

const CONTENT_HUBS = [
  { label: "Bible Library", value: "66 books · 1,189 chapters", detail: "Full WEB Bible" },
  { label: "12-Lesson Course", value: "12", detail: "Free Bible course" },
  { label: "Life Help Guides", value: "20", detail: "Real-life topics" },
  { label: "Bible People", value: "30", detail: "Character hubs" },
  { label: "Prayers", value: "20", detail: "Ready-to-pray guides" },
  { label: "Reading Plans", value: "5", detail: "Daily checklists" },
  { label: "City Bible Studies", value: "1,000+", detail: "US & global city pages" },
];

function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#e8f1ff] ${className}`} aria-hidden="true" />;
}

function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-[#e2e8f0] bg-white p-4 sm:p-5 ${className}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold tracking-tight text-[#142033]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function KpiCard({ label, value, loading }: { label: string; value: string; loading?: boolean }) {
  return (
    <article className="rounded-2xl border border-[#e2e8f0] bg-white p-3.5 sm:p-4">
      <p className="text-[11px] font-medium uppercase tracking-wider text-[#64748b]">{label}</p>
      {loading ? (
        <Skeleton className="mt-3 h-8 w-24" />
      ) : (
        <p className="mt-2 truncate text-xl font-semibold tabular-nums text-[#142033] sm:text-2xl">{value}</p>
      )}
    </article>
  );
}

function ShareBar({ share, color = "#1976F3" }: { share: number; color?: string }) {
  const width = Math.max(0, Math.min(100, share * 100));
  return (
    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e8f1ff]">
      <div className="h-full rounded-full transition-all" style={{ width: `${width}%`, background: color }} />
    </div>
  );
}

function pageHref(path: string): string {
  if (!path) return SITE;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function StatsDashboard({ initial }: { initial: StatsSnapshotResponse }) {
  const [range, setRange] = useState<StatsRange>("28d");
  const [chartMetric, setChartMetric] = useState<ChartMetric>("pageViews");
  const [pageQuery, setPageQuery] = useState("");
  const [payload, setPayload] = useState<AnalyticsSnapshotPayload | null>(initial.payload);
  const [updatedAt, setUpdatedAt] = useState<string | null>(initial.updatedAt);
  const [measurementId, setMeasurementId] = useState<string | null>(
    initial.measurementId || initial.payload?.measurementId || "G-J8QQXT6WRM",
  );
  const [content, setContent] = useState<ContentEngineCounts>(initial.content);
  const [loading, setLoading] = useState(!initial.payload && !initial.error);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(initial.error ?? null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => n + 1), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const load = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/stats/snapshot", { cache: "no-store" });
      const data = (await res.json()) as StatsSnapshotResponse;
      setContent(data.content ?? { publishedEn: null, queuedEn: null });
      setMeasurementId(data.measurementId || data.payload?.measurementId || "G-J8QQXT6WRM");
      if (!data.payload) {
        setPayload(null);
        setUpdatedAt(null);
        setError(data.error || "Unable to load analytics.");
      } else {
        setPayload(data.payload);
        setUpdatedAt(data.updatedAt);
        setError(data.error ?? null);
      }
    } catch (err) {
      setPayload(null);
      setError(err instanceof Error ? err.message : "Unable to load analytics.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const overview = payload?.ranges[range];
  const syncedLabel = useMemo(() => {
    void tick;
    return formatRelativeTime(updatedAt);
  }, [updatedAt, tick]);

  const filteredPages = useMemo(() => {
    const pages = payload?.topPages ?? [];
    const q = pageQuery.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter(
      (page) => page.path.toLowerCase().includes(q) || page.title.toLowerCase().includes(q),
    );
  }, [payload?.topPages, pageQuery]);

  const channelTotal = payload?.channels.reduce((sum, row) => sum + row.sessions, 0) || 0;
  const sourceTotal = payload?.sources.reduce((sum, row) => sum + row.sessions, 0) || 0;
  const countryTotal = payload?.countries.reduce((sum, row) => sum + row.users, 0) || 0;
  const languageTotal = payload?.languages.reduce((sum, row) => sum + row.users, 0) || 0;
  const deviceTotal = payload?.devices.reduce((sum, row) => sum + row.sessions, 0) || 0;

  const articleProgress =
    content.publishedEn == null ? 0 : Math.min(1, content.publishedEn / ENGLISH_ARTICLE_TARGET);

  const realtimeCountries = payload?.realtime.byCountry ?? [];

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <header className="border-b border-[#e2e8f0] pb-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-[#142033] sm:text-3xl">
                Read Talk Pray Live Stats
              </h1>
              <span className="rounded-md border border-[#c5d9fb] bg-[#e7f0ff] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#1976F3]">
                {measurementId || "G-J8QQXT6WRM"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Active Now (30m): {loading ? "…" : formatNumber(payload?.realtime.activeUsers ?? 0)}
                {(payload?.realtime.screenPageViews ?? 0) > 0 && (
                  <span className="text-emerald-600/80">· {formatNumber(payload?.realtime.screenPageViews)} views</span>
                )}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#64748b]">
              Last updated {syncedLabel}
              {updatedAt ? ` · ${formatLocalTimestamp(updatedAt, payload?.timeZone)}` : ""}
              {payload?.timeZone ? ` · ${payload.timeZone}` : ""}
            </p>
            <nav className="mt-3 flex flex-wrap gap-2 text-sm">
              <Link
                href="/"
                className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-[#142033] transition-colors hover:border-[#1976F3] hover:text-[#1976F3]"
              >
                Home
              </Link>
              <Link
                href="/christianity"
                className="rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-[#142033] transition-colors hover:border-[#1976F3] hover:text-[#1976F3]"
              >
                Christianity
              </Link>
            </nav>
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div
              className="inline-flex rounded-lg border border-[#e2e8f0] bg-white p-1"
              role="group"
              aria-label="Date range"
            >
              {RANGE_OPTIONS.map((option) => {
                const active = range === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setRange(option.id)}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      active ? "bg-[#1976F3] text-white" : "text-[#64748b] hover:text-[#142033]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => void load(true)}
              disabled={refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-sm font-medium text-[#142033] disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      {error && (
        <div
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          Couldn&apos;t load live analytics from Supabase. {error}
        </div>
      )}

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-3" aria-label="KPI overview">
        <KpiCard label="Active Users" value={formatNumber(overview?.activeUsers)} loading={loading} />
        <KpiCard label="New Users" value={formatNumber(overview?.newUsers)} loading={loading} />
        <KpiCard label="Sessions" value={formatNumber(overview?.sessions)} loading={loading} />
        <KpiCard label="Page Views" value={formatNumber(overview?.pageViews)} loading={loading} />
        <KpiCard label="Engagement Rate" value={formatPercent(overview?.engagementRate)} loading={loading} />
        <KpiCard
          label="Avg Session Duration"
          value={formatDuration(overview?.avgSessionDuration)}
          loading={loading}
        />
        <KpiCard label="Bounce Rate" value={formatPercent(overview?.bounceRate)} loading={loading} />
        <KpiCard label="Key Events" value={formatNumber(overview?.keyEvents)} loading={loading} />
        <KpiCard label="Total Events" value={formatNumber(overview?.eventCount)} loading={loading} />
      </section>

      <div className="mt-5 grid gap-5 xl:grid-cols-5">
        <Panel
          className="xl:col-span-3"
          title="Daily Traffic (28 Days)"
          action={
            <div className="inline-flex rounded-lg border border-[#e2e8f0] p-0.5">
              {CHART_METRICS.map((metric) => {
                const active = chartMetric === metric.id;
                return (
                  <button
                    key={metric.id}
                    type="button"
                    onClick={() => setChartMetric(metric.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      active ? "bg-[#1976F3] text-white" : "text-[#64748b]"
                    }`}
                  >
                    {metric.label}
                  </button>
                );
              })}
            </div>
          }
        >
          {loading ? (
            <Skeleton className="h-56 w-full" />
          ) : (
            <DailyTrafficChart daily={payload?.daily ?? []} metric={chartMetric} />
          )}
        </Panel>

        <Panel className="xl:col-span-2" title="Ministry Impact">
          <div className="grid gap-3">
            {MINISTRY_EVENTS.map((event) => {
              const Icon = event.icon;
              const count = payload?.ministryImpact[event.key] ?? 0;
              return (
                <article key={event.key} className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#64748b]">{event.label}</p>
                      {loading ? (
                        <Skeleton className="mt-2 h-7 w-16" />
                      ) : (
                        <p className="mt-1 text-2xl font-semibold tabular-nums text-[#142033]">
                          {formatNumber(count)}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-[#64748b]">
                        <code className="text-[10px]">{event.key}</code>
                      </p>
                    </div>
                    <span
                      className="rounded-lg p-2"
                      style={{ background: `${event.accent}18`, color: event.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              );
            })}

            {realtimeCountries.length > 0 && (
              <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
                <p className="text-xs font-medium uppercase tracking-wider text-[#64748b]">
                  Realtime by Country
                </p>
                <ul className="mt-2 space-y-2">
                  {realtimeCountries.map((row) => (
                    <li key={row.country} className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#142033]">{row.country}</span>
                      <span className="tabular-nums text-[#64748b]">{formatNumber(row.activeUsers)} active</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Panel title="Acquisition Channels">
          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (payload?.channels ?? []).length === 0 ? (
            <p className="text-sm text-[#64748b]">No channel data yet.</p>
          ) : (
            <ul className="space-y-3">
              {(payload?.channels ?? []).map((row) => {
                const share = shareOf(row.sessions, channelTotal);
                return (
                  <li key={row.channel}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-[#142033]">{row.channel}</span>
                      <span className="tabular-nums text-[#64748b]">{formatPercent(share)}</span>
                    </div>
                    <ShareBar share={share} />
                    <p className="mt-1 text-xs text-[#64748b]">
                      {formatNumber(row.sessions)} sessions · {formatNumber(row.activeUsers)} users
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel title="Top Sources / Mediums">
          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (payload?.sources ?? []).length === 0 ? (
            <p className="text-sm text-[#64748b]">No source data yet.</p>
          ) : (
            <ul className="space-y-3">
              {(payload?.sources ?? []).map((row) => {
                const share = shareOf(row.sessions, sourceTotal);
                return (
                  <li key={row.sourceMedium}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="truncate font-medium text-[#142033]">{row.sourceMedium}</span>
                      <span className="shrink-0 tabular-nums text-[#64748b]">{formatPercent(share)}</span>
                    </div>
                    <ShareBar share={share} color="#16a34a" />
                    <p className="mt-1 text-xs text-[#64748b]">
                      {formatNumber(row.sessions)} sessions · {formatNumber(row.activeUsers)} users
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>

      <Panel
        className="mt-5"
        title="Top Pages"
        action={
          <label className="relative block w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94a3b8]" />
            <input
              type="search"
              value={pageQuery}
              onChange={(event) => setPageQuery(event.target.value)}
              placeholder="Filter by path or title…"
              className="w-full rounded-lg border border-[#e2e8f0] bg-white py-1.5 pl-8 pr-3 text-sm text-[#142033] outline-none focus:border-[#1976F3]"
            />
          </label>
        }
      >
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-[#64748b]">
                <th className="pb-2 pr-4 font-medium">Page</th>
                <th className="pb-2 pr-4 font-medium">Views</th>
                <th className="pb-2 font-medium">Users</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={3} className="py-4">
                    <Skeleton className="h-24 w-full" />
                  </td>
                </tr>
              )}
              {!loading && filteredPages.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-4 text-sm text-[#64748b]">
                    No matching pages.
                  </td>
                </tr>
              )}
              {!loading &&
                filteredPages.map((page) => (
                  <tr key={`${page.path}-${page.title}`} className="border-t border-[#e2e8f0]">
                    <td className="max-w-[28rem] py-2.5 pr-4">
                      <a
                        href={pageHref(page.path)}
                        className="font-medium text-[#1976F3] hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {page.path}
                      </a>
                      {page.title ? <p className="truncate text-xs text-[#64748b]">{page.title}</p> : null}
                    </td>
                    <td className="py-2.5 pr-4 tabular-nums text-[#142033]">{formatNumber(page.views)}</td>
                    <td className="py-2.5 tabular-nums text-[#142033]">{formatNumber(page.users)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="mt-5 grid gap-5 xl:grid-cols-4">
        <Panel
          className="xl:col-span-2"
          title="Countries"
          action={
            <span className="inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] px-2 py-0.5 text-xs text-[#64748b]">
              <Globe2 className="h-3.5 w-3.5" />
              {formatNumber(payload?.countries.length ?? 0)} countries reached
            </span>
          }
        >
          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (payload?.countries ?? []).length === 0 ? (
            <p className="text-sm text-[#64748b]">No country data yet.</p>
          ) : (
            <ul className="space-y-3">
              {(payload?.countries ?? []).map((row) => {
                const share = shareOf(row.users, countryTotal);
                return (
                  <li key={row.country}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="truncate font-medium text-[#142033]">{row.country}</span>
                      <span className="shrink-0 tabular-nums text-[#64748b]">{formatPercent(share)}</span>
                    </div>
                    <ShareBar share={share} />
                    <p className="mt-1 text-xs text-[#64748b]">
                      {formatNumber(row.users)} users · {formatNumber(row.sessions)} sessions
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel title="Top Cities">
          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
            </div>
          ) : (payload?.cities ?? []).length === 0 ? (
            <p className="text-sm text-[#64748b]">No city data yet.</p>
          ) : (
            <ul className="space-y-2.5">
              {(payload?.cities ?? []).slice(0, 12).map((row) => (
                <li
                  key={`${row.city}-${row.country}`}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#142033]">{row.city}</p>
                    <p className="truncate text-xs text-[#64748b]">{row.country}</p>
                  </div>
                  <span className="shrink-0 tabular-nums text-xs text-[#64748b]">
                    {formatNumber(row.users)} users
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Languages" action={<Languages className="h-4 w-4 text-[#64748b]" />}>
          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (payload?.languages ?? []).length === 0 ? (
            <p className="text-sm text-[#64748b]">No language data yet.</p>
          ) : (
            <ul className="space-y-3">
              {(payload?.languages ?? []).map((row) => {
                const share = shareOf(row.users, languageTotal);
                return (
                  <li key={row.language}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-[#142033]">{row.language}</span>
                      <span className="tabular-nums text-[#64748b]">{formatPercent(share)}</span>
                    </div>
                    <ShareBar share={share} color="#7c3aed" />
                    <p className="mt-1 text-xs text-[#64748b]">{formatNumber(row.users)} users</p>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Panel title="Devices" action={<MonitorSmartphone className="h-4 w-4 text-[#64748b]" />}>
          {loading ? (
            <Skeleton className="h-40 w-full" />
          ) : (payload?.devices ?? []).length === 0 ? (
            <p className="text-sm text-[#64748b]">No device data yet.</p>
          ) : (
            <div className="space-y-3">
              <div className="flex h-3 overflow-hidden rounded-full bg-[#e8f1ff]">
                {(payload?.devices ?? []).map((device) => {
                  const colors: Record<string, string> = {
                    mobile: "#1976F3",
                    desktop: "#16a34a",
                    tablet: "#ca8a04",
                  };
                  return (
                    <div
                      key={device.device}
                      style={{
                        width: `${shareOf(device.sessions, deviceTotal) * 100}%`,
                        background: colors[device.device.toLowerCase()] || "#1976F3",
                      }}
                      title={`${titleCaseDevice(device.device)} ${formatPercent(shareOf(device.sessions, deviceTotal))}`}
                    />
                  );
                })}
              </div>
              <ul className="space-y-3">
                {(payload?.devices ?? []).map((device) => {
                  const share = shareOf(device.sessions, deviceTotal);
                  const colors: Record<string, string> = {
                    mobile: "#1976F3",
                    desktop: "#16a34a",
                    tablet: "#ca8a04",
                  };
                  return (
                    <li key={device.device}>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium text-[#142033]">{titleCaseDevice(device.device)}</span>
                        <span className="tabular-nums text-[#64748b]">
                          {formatPercent(share)} · {formatNumber(device.sessions)} sessions
                        </span>
                      </div>
                      <ShareBar
                        share={share}
                        color={colors[device.device.toLowerCase()] || "#1976F3"}
                      />
                      <p className="mt-1 text-xs text-[#64748b]">{formatNumber(device.users)} users</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </Panel>

        <Panel title="GA4 Events" action={<MousePointerClick className="h-4 w-4 text-[#64748b]" />}>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-[#64748b]">
                  <th className="pb-2 pr-4 font-medium">Event</th>
                  <th className="pb-2 pr-4 font-medium">Count</th>
                  <th className="pb-2 font-medium">Users</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={3} className="py-3">
                      <Skeleton className="h-20 w-full" />
                    </td>
                  </tr>
                )}
                {!loading && (payload?.events ?? []).length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-3 text-sm text-[#64748b]">
                      No events yet.
                    </td>
                  </tr>
                )}
                {!loading &&
                  (payload?.events ?? []).map((event) => (
                    <tr key={event.eventName} className="border-t border-[#e2e8f0]">
                      <td className="py-2 pr-4 font-mono text-xs text-[#142033]">{event.eventName}</td>
                      <td className="py-2 pr-4 tabular-nums">{formatNumber(event.eventCount)}</td>
                      <td className="py-2 tabular-nums">{formatNumber(event.users)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <Panel
        className="mt-5"
        title="Content & SEO Growth Engine"
        action={<BookOpen className="h-4 w-4 text-[#64748b]" />}
      >
        <div className="mb-4 rounded-xl border border-[#c5d9fb] bg-[#e7f0ff] p-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#1976F3]">
                Published English Articles
              </p>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-[#142033]">
                {content.publishedEn == null ? "—" : formatNumber(content.publishedEn)}
                <span className="ml-2 text-base font-medium text-[#64748b]">
                  / {formatNumber(ENGLISH_ARTICLE_TARGET)}
                </span>
              </p>
            </div>
            <p className="text-sm tabular-nums text-[#64748b]">{formatPercent(articleProgress)} of goal</p>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-[#1976F3] transition-all"
              style={{ width: `${articleProgress * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-4">
          <article className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
            <p className="text-[11px] uppercase tracking-wider text-[#64748b]">Queued English Topics</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-[#142033]">
              {content.queuedEn == null ? "—" : formatNumber(content.queuedEn)}
            </p>
            <p className="mt-1 text-xs text-[#64748b]">
              {content.queuedEn == null ? "Unavailable" : "Waiting in calendar"}
            </p>
          </article>
          {CONTENT_HUBS.map((item) => (
            <article key={item.label} className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
              <p className="text-[11px] uppercase tracking-wider text-[#64748b]">{item.label}</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-[#142033]">{item.value}</p>
              <p className="mt-1 text-xs text-[#64748b]">{item.detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-[#64748b]">
          <Activity className="h-3.5 w-3.5" />
          Traffic from GA4 snapshots plus live content-engine counts, so reach and publishing scale sit on one
          page.
        </p>
      </Panel>
    </div>
  );
}
