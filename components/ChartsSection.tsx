'use client';

import { useMemo, useState } from 'react';
import {
  alertsOverTime,
  alertsOverTimeDemo,
  riskDistribution,
  riskDistributionDemo,
} from '@/lib/demoData';

type ChartsSectionProps = {
  demoMode: boolean;
};

function RiskDistributionChart({ demoMode }: { demoMode: boolean }) {
  const buckets = demoMode ? riskDistributionDemo : riskDistribution;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxValue = useMemo(
    () => Math.max(...buckets.map((b) => b.value)),
    [buckets]
  );

  const activeBucket = activeIndex != null ? buckets[activeIndex] : buckets[0];

  return (
    <div className="mt-4 h-[320px] rounded-xl border border-slate-700/40 bg-slate-900/40 px-4 py-5">
      <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
        <span>Hover a bucket to inspect distribution</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-1 border border-slate-700/70">
          <span className="h-1.5 w-3 rounded-full bg-sky-400/60" />
          <span className="text-[10px] text-slate-200">
            {activeBucket.label} · {activeBucket.value}%
          </span>
        </span>
      </div>
      <div className="flex h-[230px] items-end gap-4">
        {buckets.map((bucket, index) => {
          const height = (bucket.value / maxValue) * 100;
          const isActive = activeIndex === index;
          return (
            <button
              key={bucket.label}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              className="group flex flex-1 h-full flex-col items-center gap-3 focus:outline-none"
            >
              <div className="relative flex h-full w-full items-end justify-center">
                <div className="w-6 h-full rounded-full bg-slate-800/60 border border-slate-600/40 overflow-hidden flex items-end">
                  <div
                    className={`w-full rounded-t-full bg-gradient-to-t from-sky-600/90 to-sky-400/80 transition-all duration-200 ${
                      isActive ? 'opacity-100 shadow-[0_0_12px_rgba(56,189,248,0.25)]' : 'opacity-80 group-hover:opacity-90'
                    }`}
                    style={{ height: `${Math.max(18, height)}%` }}
                  />
                </div>
              </div>
              <div className="flex flex-col items-center gap-0.5 text-center">
                <span className="text-[10px] font-medium text-slate-100">
                  {bucket.value}%
                </span>
                <span className="text-[10px] text-slate-500 leading-tight max-w-[80px]">
                  {bucket.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AlertsOverTimeChart({ demoMode }: { demoMode: boolean }) {
  const series = demoMode ? alertsOverTimeDemo : alertsOverTime;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxValue = useMemo(
    () => Math.max(...series.map((p) => p.value)),
    [series]
  );
  const activePoint =
    activeIndex != null ? series[activeIndex] : series[series.length - 1];

  return (
    <div className="mt-4 h-[320px] rounded-xl border border-slate-700/40 bg-slate-900/40 px-4 py-5">
      <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
        <span>Hover the line to see daily alerts</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-1 border border-slate-700/70">
          <span className="h-1 w-1 rounded-full bg-sky-400/80 ring-[1.5px] ring-sky-500/40" />
          <span className="text-[10px] text-slate-200">
            {activePoint.day} · {activePoint.value} alerts
          </span>
        </span>
      </div>
      <div className="relative h-[230px]">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <linearGradient id="alertsGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={buildAreaPath(series, maxValue)} fill="url(#alertsGradient)" stroke="none" />
          <path
            d={buildLinePath(series, maxValue)}
            fill="none"
            stroke="#60a5fa"
            strokeWidth={0.8}
            style={{ filter: 'drop-shadow(0 0 6px rgba(59, 130, 246, 0.2))' }}
          />
          {series.map((point, index) => {
            const x = (index / (series.length - 1)) * 90 + 5;
            const y = 90 - (point.value / maxValue) * 70;
            const isActive = activeIndex === index;
            return (
              <g key={point.day}>
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 1.8 : 1.2}
                  fill="#e0f2fe"
                  stroke="#38bdf8"
                  strokeWidth={0.5}
                  style={isActive ? { filter: 'drop-shadow(0 0 4px rgba(59, 130, 246, 0.4))' } : undefined}
                />
                <rect
                  x={x - 4}
                  y={0}
                  width={8}
                  height={100}
                  fill="transparent"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                />
              </g>
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-1 text-[10px] text-slate-500">
          {series.map((point) => (
            <span key={point.day}>{point.day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function buildLinePath(points: typeof alertsOverTime, maxValue: number): string {
  if (!points.length) return '';
  return points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * 90 + 5;
      const y = 90 - (point.value / maxValue) * 70;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
}

function buildAreaPath(points: typeof alertsOverTime, maxValue: number): string {
  if (!points.length) return '';
  const line = buildLinePath(points, maxValue);
  const firstX = 5;
  const lastX = 95;
  return `${line} L ${lastX} 95 L ${firstX} 95 Z`;
}

export function ChartsSection({ demoMode }: ChartsSectionProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <article className="relative overflow-hidden rounded-2xl glass edge-glow lux-hover p-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 rounded-2xl bg-gradient-to-b from-white/10 to-transparent" />
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-tight text-white/90">
              Risk Distribution
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400/80">
              Bucketed delivery risk across active orders.
            </p>
          </div>
        </div>
        <RiskDistributionChart demoMode={demoMode} />
      </article>

      <article className="relative overflow-hidden rounded-2xl glass edge-glow lux-hover p-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 rounded-2xl h-20 bg-gradient-to-b from-white/10 to-transparent" />
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-tight text-white/90">
              Alerts Over Time
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400/80">
              Daily alert volume for the last week.
            </p>
          </div>
        </div>
        <AlertsOverTimeChart demoMode={demoMode} />
      </article>
    </section>
  );
}

