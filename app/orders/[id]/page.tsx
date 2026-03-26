import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Badge } from '@/components/Badge';
import { atRiskOrders, OrderIssue, RecommendedAction, TimelineEvent } from '@/lib/demoData';

type OrderPageProps = {
  params: {
    id: string;
  };
};

function statusTone(status: string) {
  switch (status) {
    case 'Delayed':
      return 'warning' as const;
    case 'Out for Delivery':
      return 'info' as const;
    case 'Delivered':
      return 'success' as const;
    default:
      return 'neutral' as const;
  }
}

function riskTone(risk: string) {
  switch (risk) {
    case 'High':
      return 'danger' as const;
    case 'Medium':
      return 'warning' as const;
    default:
      return 'neutral' as const;
  }
}

function timelineStatusClasses(status: TimelineEvent['status']) {
  if (status === 'past') {
    return 'border-sky-500/60 bg-sky-500/5';
  }
  if (status === 'current') {
    return 'border-emerald-400/70 bg-emerald-500/10';
  }
  return 'border-slate-500/60 bg-slate-900/60';
}

function issueSeverityLabel(issue: OrderIssue) {
  if (issue.severity === 'high') return 'High impact';
  if (issue.severity === 'medium') return 'Moderate impact';
  return 'Low impact';
}

function actionImpactLabel(action: RecommendedAction) {
  if (action.impact === 'high') return 'High impact';
  if (action.impact === 'medium') return 'Medium impact';
  return 'Low impact';
}

export default function OrderPage({ params }: OrderPageProps) {
  const order = atRiskOrders.find((o) => o.orderId === params.id);

  if (!order) {
    return notFound();
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <Header />

        <section className="glass soft-shadow card-sheen p-6 rounded-2xl border lux-border">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span>Order</span>
                <span className="h-px w-5 bg-slate-600/60" />
                <span className="font-mono text-slate-200 tracking-tight">{order.orderId}</span>
              </div>
              <h1 className="font-display text-2xl font-semibold tracking-tight lux-title">
                {order.customer}
              </h1>
              <p className="text-sm text-slate-300/90">
                Detailed view of delivery progression, issues, and recommended interventions.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <div className="flex items-center gap-2">
                <Badge tone={statusTone(order.status)}>{order.status}</Badge>
                <Badge tone={riskTone(order.risk)}>{order.risk} risk</Badge>
              </div>
              <div className="text-sm text-slate-300">
                <span className="text-slate-400">Promise window: </span>
                <span>{order.deliveryDate}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="glass soft-shadow card-sheen p-6 rounded-2xl lg:col-span-2 border lux-border">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight lux-title">
                  Delivery timeline
                </h2>
                <p className="mt-1 text-sm lux-subtext">
                  Live view of key operational milestones and holds.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {order.timeline.map((event, index) => {
                const isLast = index === order.timeline.length - 1;
                return (
                  <div key={event.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-full border text-[10px] text-slate-50 ${timelineStatusClasses(
                          event.status
                        )}`}
                      >
                        {index + 1}
                      </div>
                      {!isLast && (
                        <div className="mt-1 h-full w-px flex-1 bg-gradient-to-b from-slate-600/80 via-slate-700/60 to-slate-800/40" />
                      )}
                    </div>
                    <div className="flex-1 rounded-2xl border border-slate-700/60 bg-slate-950/50 px-4 py-3">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-sm font-medium text-slate-100">
                          {event.label}
                        </p>
                        <span className="text-xs text-slate-400">{event.timestamp}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="glass soft-shadow card-sheen p-6 rounded-2xl border lux-border">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight lux-title">
                  Open issues
                </h2>
                <p className="mt-1 text-sm lux-subtext">
                  Factors currently increasing risk on this delivery.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {order.issues.map((issue) => (
                <div
                  key={issue.id}
                  className="rounded-2xl border border-slate-700/70 bg-slate-950/60 px-4 py-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-100">
                        {issue.title}
                      </p>
                      <p className="text-sm text-slate-400">
                        {issue.description}
                      </p>
                    </div>
                    <Badge tone={issue.severity === 'high' ? 'danger' : issue.severity === 'medium' ? 'warning' : 'neutral'}>
                      {issueSeverityLabel(issue)}
                    </Badge>
                  </div>
                </div>
              ))}
              {order.issues.length === 0 && (
                <p className="text-[11px] text-slate-500">
                  No open issues are currently impacting this order.
                </p>
              )}
            </div>
          </article>
        </section>

        <section className="glass soft-shadow card-sheen p-6 rounded-2xl border lux-border">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight lux-title">
                Recommended actions
              </h2>
              <p className="mt-1 text-sm lux-subtext">
                CX and ops playbook suggestions to reduce risk and protect experience.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {order.actions.map((action) => (
              <div
                key={action.id}
                className="flex gap-3 rounded-2xl border border-slate-700/70 bg-slate-950/60 px-4 py-3"
              >
                <div className="mt-1 h-4 w-4 rounded-full border border-slate-600 bg-slate-900/60" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-slate-100">
                      {action.label}
                    </p>
                    <Badge
                      tone={
                        action.impact === 'high'
                          ? 'info'
                          : action.impact === 'medium'
                          ? 'warning'
                          : 'neutral'
                      }
                    >
                      {actionImpactLabel(action)}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-500">
                    Suggested by {action.suggestedBy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

