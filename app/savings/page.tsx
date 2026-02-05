"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import RecommendationCard from "@/components/RecommendationCard";
import SavingsCard from "@/components/SavingsCard";
import type { Recommendation, Subscription } from "@/lib/types";
import { mockSubscriptions } from "@/lib/mock-subscriptions";

const STORAGE_KEY = "subzero_subscriptions";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const buildSavingsRecommendations = (subs: Subscription[]): Recommendation[] => {
  if (subs.length === 0) return [];
  return [
    {
      id: "save_streaming",
      title: "Pause two streaming services",
      detail: "Rotate Netflix, Hulu, and Disney+ instead of paying all at once.",
      impact: "Save $25.98/mo",
      potentialMonthlySavings: 25.98,
      tag: "overlap",
    },
    {
      id: "save_storage",
      title: "Consolidate storage",
      detail: "Pick iCloud+ or Google One and drop the rest.",
      impact: "Save $14.98/mo",
      potentialMonthlySavings: 14.98,
      tag: "overlap",
    },
    {
      id: "save_annual",
      title: "Switch to annual billing",
      detail: "Spotify, Notion, and Headspace offer annual discounts.",
      impact: "Save $48/year",
      tag: "annual",
    },
  ];
};

export default function SavingsPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);

  useEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem(STORAGE_KEY)
        : null;
    const data = stored ? (JSON.parse(stored) as Subscription[]) : [];
    setSubscriptions(data.length ? data : mockSubscriptions);
  }, []);

  const recommendations = useMemo(
    () => buildSavingsRecommendations(subscriptions),
    [subscriptions]
  );

  const monthlySavings = recommendations.reduce(
    (sum, rec) => sum + (rec.potentialMonthlySavings || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <main className="space-y-10 px-6 pb-20 md:px-12 lg:px-20">
        <section className="grid gap-6 lg:grid-cols-3">
          <SavingsCard
            title="Saved so far"
            value={currency.format(96.2)}
            helper="Based on cancellations last 30 days"
          />
          <SavingsCard
            title="Potential monthly"
            value={currency.format(monthlySavings)}
            helper="Optimize overlaps + annual plans"
          />
          <SavingsCard
            title="Next 12 months"
            value={currency.format(monthlySavings * 12)}
            helper="Projected savings if applied"
          />
        </section>

        <section className="surface-card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold">AI recommendations</h2>
          <p className="mt-2 text-muted">
            Focus on the biggest overlapping categories first.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {recommendations.map((rec) => (
              <RecommendationCard key={rec.id} recommendation={rec} />
            ))}
          </div>
        </section>

        <section className="surface-card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold">Momentum tracker</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              {
                label: "Cancelled",
                value: "3 services",
                helper: "Netflix, Dropbox, Headspace",
              },
              {
                label: "Paused",
                value: "2 services",
                helper: "Hulu, Disney+",
              },
              {
                label: "Optimized",
                value: "4 services",
                helper: "Annual pricing upgrades",
              },
              {
                label: "Next action",
                value: "Adobe plan audit",
                helper: "Due before Feb 9, 2026",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#1f1f1f] bg-[#101010] px-4 py-4"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  {item.label}
                </p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {item.value}
                </p>
                <p className="text-sm text-muted">{item.helper}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
