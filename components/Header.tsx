'use client';

import Link from 'next/link';
import { AlertTriangle, Rocket } from 'lucide-react';
import { Button } from './Button';

type HeaderProps = {
  demoMode?: boolean;
  onToggleDemoMode?: () => void;
};

export function Header({ demoMode = false, onToggleDemoMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/5">
      <div className="glass-strong flex items-center justify-between px-5 py-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-1.5 py-1 transition-colors hover:bg-white/[0.04]"
          aria-label="Go to DeliveryPulse dashboard"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-500/30 bg-slate-800/50 text-white">
            <span className="text-sm font-semibold tracking-tight">DP</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-white">
              DeliveryPulse
            </span>
            <p className="text-xs text-slate-400">Ops + CX Cockpit</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            className={`text-xs px-3 py-1.5 ${
              demoMode ? 'border-sky-500/70 bg-sky-500/15 text-sky-200' : ''
            }`}
            iconLeft={<Rocket className="h-3.5 w-3.5" />}
            onClick={onToggleDemoMode}
          >
            <span className="inline-flex items-center gap-1.5">
              <span>Demo Mode</span>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  demoMode
                    ? 'bg-emerald-400 shadow-[0_0_0.6rem_rgba(52,211,153,0.9)]'
                    : 'bg-slate-500'
                }`}
              />
            </span>
          </Button>
          <Button
            type="button"
            variant="primary"
            className="text-xs px-3 py-1.5"
            iconLeft={<AlertTriangle className="h-3.5 w-3.5" />}
          >
            Create Alert
          </Button>
        </div>
      </div>
    </header>
  );
}

