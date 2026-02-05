"use client";

import type { Subscription } from "@/lib/types";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export default function CostSummary({
  subscriptions,
}: {
  subscriptions: Subscription[];
}) {
  const totalMonthly = subscriptions.reduce(
    (sum, sub) => sum + sub.monthlyAmount,
    0
  );
  const totalYearly = totalMonthly * 12;
  const highSpend = subscriptions
    .filter((sub) => sub.monthlyAmount > 25)
    .reduce((sum, sub) => sum + sub.monthlyAmount, 0);

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="surface-card rounded-3xl p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          Monthly Burn
        </p>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-5xl font-semibold text-white md:text-6xl">
              {currency.format(totalMonthly)}
            </p>
            <p className="text-muted">{subscriptions.length} active subscriptions</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-green">
            <ArrowDownRight className="h-5 w-5" />
            <span>Potential savings ready</span>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="glass rounded-2xl p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Annual Burn
            </p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {currency.format(totalYearly)}
            </p>
          </div>
          <div className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted">
              High Spend
              <ArrowUpRight className="h-4 w-4 text-red" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-red">
              {currency.format(highSpend)}
            </p>
          </div>
        </div>
      </div>
      <div className="surface-card rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          Focus Areas
        </p>
        <ul className="mt-4 space-y-4 text-sm">
          <li className="flex items-center justify-between">
            <span className="text-muted">Streaming overlap</span>
            <span className="badge badge-amber">3 services</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted">Cloud storage</span>
            <span className="badge badge-green">$24.97/mo</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted">Top renewal week</span>
            <span className="badge badge-red">Feb 10 - Feb 16</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
