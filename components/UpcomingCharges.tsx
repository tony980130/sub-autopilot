"use client";

import type { Subscription } from "@/lib/types";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export default function UpcomingCharges({
  subscriptions,
}: {
  subscriptions: Subscription[];
}) {
  const upcoming = [...subscriptions]
    .sort(
      (a, b) =>
        new Date(a.nextBillingDate).getTime() -
        new Date(b.nextBillingDate).getTime()
    )
    .slice(0, 6);

  return (
    <div className="surface-card rounded-3xl p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">
        Upcoming Charges
      </p>
      <div className="mt-4 space-y-4">
        {upcoming.map((sub) => (
          <div
            key={sub.id}
            className="flex items-center justify-between rounded-2xl border border-[#1c1c1c] bg-[#101010] px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-white">
                {sub.serviceName}
              </p>
              <p className="text-xs text-muted">{formatDate(sub.nextBillingDate)}</p>
            </div>
            <span className="text-sm text-white">
              {currency.format(sub.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
