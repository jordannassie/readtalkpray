"use client";

import { useMemo, useState } from "react";
import { formatNumber } from "@/lib/stats/format";
import type { ChartMetric, DailyPoint } from "@/lib/stats/types";

const CHART_METRICS: Array<{ id: ChartMetric; label: string }> = [
  { id: "pageViews", label: "Page Views" },
  { id: "activeUsers", label: "Active Users" },
  { id: "sessions", label: "Sessions" },
];

export function DailyTrafficChart({ daily, metric }: { daily: DailyPoint[]; metric: ChartMetric }) {
  const [hover, setHover] = useState<number | null>(null);
  const width = 720;
  const height = 240;
  const padX = 36;
  const padTop = 20;
  const padBottom = 36;

  const points = useMemo(() => {
    const sorted = [...daily].filter((d) => d.date).sort((a, b) => a.date.localeCompare(b.date));
    const max = Math.max(1, ...sorted.map((d) => d[metric]));
    const innerW = width - padX * 2;
    const innerH = height - padTop - padBottom;
    return sorted.map((point, index) => {
      const x = sorted.length === 1 ? padX + innerW / 2 : padX + (index / (sorted.length - 1)) * innerW;
      const y = padTop + (1 - point[metric] / max) * innerH;
      return { ...point, x, y, value: point[metric] };
    });
  }, [daily, metric]);

  if (points.length === 0) {
    return <p className="text-sm text-[#64748b]">No daily traffic yet for this range.</p>;
  }

  const line = points.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `${padX},${height - padBottom} ${line} ${points[points.length - 1].x},${height - padBottom}`;
  const active = hover != null ? points[hover] : null;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-56 w-full sm:h-64"
        role="img"
        aria-label="Daily traffic chart"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="rtpStatsArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1976F3" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1976F3" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((t) => {
          const y = padTop + t * (height - padTop - padBottom);
          return <line key={t} x1={padX} x2={width - padX} y1={y} y2={y} stroke="#e2e8f0" strokeWidth="1" />;
        })}
        <polygon points={area} fill="url(#rtpStatsArea)" />
        <polyline fill="none" stroke="#1976F3" strokeWidth="2.5" points={line} />
        {points.map((point, index) => (
          <g key={point.date}>
            <circle
              cx={point.x}
              cy={point.y}
              r={hover === index ? 5 : 3.5}
              fill="#1976F3"
              onMouseEnter={() => setHover(index)}
            />
            {(index === 0 || index === points.length - 1 || points.length <= 8) && (
              <text x={point.x} y={height - 12} textAnchor="middle" fill="#94a3b8" fontSize="10">
                {point.date.slice(5)}
              </text>
            )}
            <rect
              x={point.x - (points.length > 1 ? (width - padX * 2) / (points.length - 1) / 2 : 20)}
              y={padTop}
              width={points.length > 1 ? (width - padX * 2) / (points.length - 1) : 40}
              height={height - padTop - padBottom}
              fill="transparent"
              onMouseEnter={() => setHover(index)}
            />
          </g>
        ))}
        {active && (
          <line
            x1={active.x}
            x2={active.x}
            y1={padTop}
            y2={height - padBottom}
            stroke="#cbd5e1"
            strokeDasharray="4 4"
          />
        )}
      </svg>
      {active && (
        <div className="pointer-events-none absolute left-1/2 top-2 z-10 -translate-x-1/2 rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-xs shadow-lg sm:left-auto sm:right-3 sm:translate-x-0">
          <p className="font-medium text-[#142033]">{active.date}</p>
          <p className="text-[#64748b]">
            {CHART_METRICS.find((m) => m.id === metric)?.label}: {formatNumber(active.value)}
          </p>
          <p className="text-[#64748b]">
            Users {formatNumber(active.activeUsers)} · Sessions {formatNumber(active.sessions)} · Views{" "}
            {formatNumber(active.pageViews)}
          </p>
        </div>
      )}
    </div>
  );
}

export { CHART_METRICS };
