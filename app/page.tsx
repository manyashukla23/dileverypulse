'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { KPIGrid } from '@/components/KPIGrid';
import { ChartsSection } from '@/components/ChartsSection';
import { OrdersTable } from '@/components/OrdersTable';

export default function Page() {
  const [demoMode, setDemoMode] = useState(false);

  return (
    <main className="relative z-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <Header
          demoMode={demoMode}
          onToggleDemoMode={() => setDemoMode((prev) => !prev)}
        />

        <section className="relative overflow-hidden rounded-2xl glass-strong edge-glow min-h-[320px]">
          {/* Hero background image */}
          <div
            className="absolute inset-0 bg-cover bg-left"
            style={{
              backgroundImage: 'url(/hero_image.png)',
              opacity: 0.9,
            }}
            aria-hidden
          />
          <div
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-black/55 via-black/30 to-transparent"
            aria-hidden
          />
          {/* Sheen highlight band (hood reflection) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-16 rounded-t-2xl bg-gradient-to-b from-white/12 via-white/5 to-transparent"
            aria-hidden
          />
          <div className="relative z-10 flex flex-col gap-3 p-6">
            <div className="flex items-center gap-3">
              <h1 className="font-display text-3xl font-semibold tracking-tight lux-title">
                Dashboard
              </h1>
              <span className="inline-flex items-center rounded-md border border-slate-500/30 bg-slate-700/50 px-2.5 py-0.5 text-xs font-medium text-slate-200">
                <span>DEMO</span>
                {demoMode && (
                  <span className="ml-1 inline-flex items-center gap-1 text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>mode on</span>
                  </span>
                )}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Real-time delivery operations and risk monitoring.
            </p>
            <p className="text-xs text-slate-400">
              Demo dataset — not real customer data.
            </p>
          </div>
        </section>

        <KPIGrid demoMode={demoMode} />

        <ChartsSection demoMode={demoMode} />

        <OrdersTable />
      </div>
    </main>
  );
}

