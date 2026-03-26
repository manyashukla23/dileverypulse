import { Activity, AlertTriangle, Clock, Truck } from 'lucide-react';
import { kpiValues, kpiValuesDemo } from '@/lib/demoData';

const kpiMeta = [
  {
    key: 'openAlerts' as const,
    label: 'Open Alerts',
    subtext: 'Requiring attention',
    Icon: AlertTriangle,
  },
  {
    key: 'avgRiskScore' as const,
    label: 'Avg Risk Score',
    subtext: 'Across open alerts',
    Icon: Activity,
  },
  {
    key: 'inTransit' as const,
    label: 'In Transit',
    subtext: 'Active deliveries',
    Icon: Truck,
  },
  {
    key: 'deliveringSoon' as const,
    label: 'Delivering Soon',
    subtext: 'Next 48 hours',
    Icon: Clock,
  },
] as const;

type KPIGridProps = {
  demoMode: boolean;
};

export function KPIGrid({ demoMode }: KPIGridProps) {
  const values = demoMode ? kpiValuesDemo : kpiValues;

  return (
    <section>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiMeta.map(({ key, label, subtext, Icon }) => (
          <article
            key={key}
            className="relative overflow-hidden rounded-2xl glass edge-glow lux-hover p-5 flex flex-col justify-between h-full"
          >
            {/* top reflection */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/10 to-transparent" />
            {/* subtle inner gradient to echo style reference */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/[0.45]"
              aria-hidden
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-xs font-medium tracking-[0.18em] uppercase text-slate-400">
                  {label}
                </span>
                <span
                  className={`mt-3 text-3xl font-semibold tracking-tight text-white ${
                    key === 'openAlerts'
                      ? 'drop-shadow-[0_4px_12px_rgba(251,146,60,0.2)]'
                      : 'drop-shadow-[0_4px_14px_rgba(59,130,246,0.2)]'
                  }`}
                >
                  {key === 'avgRiskScore' ? `${values[key]}%` : values[key].toLocaleString()}
                </span>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                  {subtext}
                </p>
              </div>
              <div className="h-9 w-9 shrink-0 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-100/90">
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

