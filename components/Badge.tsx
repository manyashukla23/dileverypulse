import type { ReactNode } from 'react';

type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export type BadgeProps = {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
};

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    'bg-slate-800/40 text-slate-200 border border-slate-200/10',
  success:
    'bg-emerald-700/35 text-emerald-100 border border-emerald-200/10',
  warning:
    'bg-amber-500/18 text-amber-100 border border-amber-200/10',
  danger:
    'bg-rose-600/80 text-white border border-rose-200/10',
  info:
    'bg-sky-600/22 text-sky-100 border border-sky-200/10',
};

export function Badge({ tone = 'neutral', children, className }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${toneClasses[tone]} ${className ?? ''}`}
    >
      {children}
    </span>
  );
}

