'use client';

import { useRouter } from 'next/navigation';
import { atRiskOrders } from '@/lib/demoData';
import { Badge } from './Badge';
import { Button } from './Button';

function statusTone(status: string) {
  switch (status) {
    case 'Delayed':
      return 'danger' as const;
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
      return 'warning' as const;
    case 'Medium':
      return 'warning' as const;
    default:
      return 'neutral' as const;
  }
}

export function OrdersTable() {
  const router = useRouter();

  const handleRowClick = (orderId: string) => {
    router.push(`/orders/${orderId}`);
  };

  return (
    <section className="relative overflow-hidden rounded-2xl glass edge-glow lux-hover p-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 rounded-2xl bg-gradient-to-b from-white/10 to-transparent" />
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-semibold tracking-tight text-white/90">
            Top At-Risk Orders
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-400/80">
            Prioritized view of orders likely to miss promise windows.
          </p>
        </div>
        <Button variant="ghost" className="text-xs px-2 py-1">
          View all
        </Button>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-700/40 bg-slate-900/40">
        <table className="min-w-full text-left text-xs">
          <thead className="table-header-tint border-b border-slate-600/30">
            <tr>
              <th className="px-4 py-3 font-medium text-white">Order</th>
              <th className="px-4 py-3 font-medium text-white">Customer</th>
              <th className="px-4 py-3 font-medium text-white">Status</th>
              <th className="px-4 py-3 font-medium text-white">Delivery Date</th>
              <th className="px-4 py-3 font-medium text-white">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/20">
            {atRiskOrders.map((order) => (
              <tr
                key={order.orderId}
                onClick={() => handleRowClick(order.orderId)}
                className="table-row-hover cursor-pointer"
              >
                <td className="px-4 py-3 text-[11px] text-slate-100">
                  {order.orderId}
                </td>
                <td className="px-4 py-3 text-[11px] text-slate-300">
                  {order.customer}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    tone={statusTone(order.status)}
                    className="bg-white/6 border border-white/10 text-white/80"
                  >
                    {order.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-[11px] text-slate-300">
                  {order.deliveryDate}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    tone={riskTone(order.risk)}
                    className="bg-blue-500/10 border border-blue-400/15 text-blue-200"
                  >
                    {order.risk}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

