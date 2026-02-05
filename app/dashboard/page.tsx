"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import CostSummary from "@/components/CostSummary";
import CategoryChart from "@/components/CategoryChart";
import UpcomingCharges from "@/components/UpcomingCharges";
import SubCard from "@/components/SubCard";
import SavingsCard from "@/components/SavingsCard";
import RecommendationCard from "@/components/RecommendationCard";
import ScanButton from "@/components/ScanButton";
import { mockSubscriptions } from "@/lib/mock-subscriptions";
import type { Recommendation, Subscription } from "@/lib/types";

const STORAGE_KEY = "subzero_subscriptions";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const loadStoredSubscriptions = () => {
  if (typeof window === "undefined") return [];
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored) as Subscription[];
  } catch {
    return [];
  }
};

const saveSubscriptions = (subs: Subscription[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
};

const buildRecommendations = (subs: Subscription[]): Recommendation[] => {
  if (subs.length === 0) return [];

  const streaming = subs.filter((sub) => sub.category === "Entertainment");
  const storage = subs.filter((sub) => sub.category === "Cloud Storage");
  const topSpend = [...subs].sort(
    (a, b) => b.monthlyAmount - a.monthlyAmount
  )[0];

  const recs: Recommendation[] = [];

  if (streaming.length >= 3) {
    recs.push({
      id: "rec_streaming",
      title: "Streaming overlap detected",
      detail:
        "You have multiple streaming services renewing this month. Pick 1-2 and pause the rest.",
      impact: `Save ${currency.format(
        streaming.slice(2).reduce((sum, sub) => sum + sub.monthlyAmount, 0)
      )}/mo`,
      potentialMonthlySavings: streaming
        .slice(2)
        .reduce((sum, sub) => sum + sub.monthlyAmount, 0),
      tag: "overlap",
    });
  }

  if (storage.length >= 2) {
    recs.push({
      id: "rec_storage",
      title: "Consolidate cloud storage",
      detail:
        "iCloud+, Dropbox, and Google One are overlapping. One upgrade can cover it.",
      impact: `Save ${currency.format(
        storage.slice(1).reduce((sum, sub) => sum + sub.monthlyAmount, 0)
      )}/mo`,
      potentialMonthlySavings: storage
        .slice(1)
        .reduce((sum, sub) => sum + sub.monthlyAmount, 0),
      tag: "overlap",
    });
  }

  if (topSpend) {
    recs.push({
      id: "rec_top",
      title: `Trim your highest spend: ${topSpend.serviceName}`,
      detail:
        "Check for annual plans, team downgrades, or pauses to reduce this line item.",
      impact: "Save $20-30/mo",
      potentialMonthlySavings: 24,
      tag: "downgrade",
    });
  }

  recs.push({
    id: "rec_annual",
    title: "Switch monthly to annual",
    detail: "Spotify, Notion, and GitHub offer annual discounts.",
    impact: "Save $48/year",
    tag: "annual",
  });

  return recs.slice(0, 4);
};

function DashboardContent() {
  const searchParams = useSearchParams();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    setSubscriptions(loadStoredSubscriptions());
  }, []);

  useEffect(() => {
    if (searchParams.get("scan") === "1") {
      handleScan();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleScan = async () => {
    setIsScanning(true);
    await new Promise((resolve) => setTimeout(resolve, 1400));
    saveSubscriptions(mockSubscriptions);
    setSubscriptions(mockSubscriptions);
    setIsScanning(false);
  };

  const handleCancel = (id: string) => {
    const updated = subscriptions.map((sub) =>
      sub.id === id ? { ...sub, status: "cancelled" as const } : sub
    );
    setSubscriptions(updated);
    saveSubscriptions(updated);
  };

  const recommendations = useMemo(
    () => buildRecommendations(subscriptions),
    [subscriptions]
  );

  const potentialSavings = recommendations.reduce(
    (sum, rec) => sum + (rec.potentialMonthlySavings || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <main className="space-y-10 px-6 pb-20 md:px-12 lg:px-20">
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <CostSummary subscriptions={subscriptions} />
          <div className="flex flex-col gap-6">
            <SavingsCard
              title="Potential Savings"
              value={currency.format(potentialSavings)}
              helper="Based on overlapping subscriptions"
            />
            <ScanButton
              onScan={handleScan}
              loading={isScanning}
              label={isScanning ? "Scanning Gmail" : "Run a fresh scan"}
              subLabel={isScanning ? "Finding receipts" : "Last scan: 2 hours ago"}
            />
          </div>
        </div>

        {subscriptions.length === 0 ? (
          <div className="surface-card rounded-3xl p-10 text-center">
            <p className="text-2xl font-semibold text-white">
              No subscriptions loaded yet
            </p>
            <p className="mt-2 text-muted">
              Run a Gmail scan to populate your dashboard instantly.
            </p>
            <div className="mx-auto mt-6 max-w-md">
              <ScanButton onScan={handleScan} loading={isScanning} />
            </div>
          </div>
        ) : (
          <>
            <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <CategoryChart subscriptions={subscriptions} />
              <UpcomingCharges subscriptions={subscriptions} />
            </section>

            <section className="grid gap-6 lg:grid-cols-3">
              {recommendations.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </section>

            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">All subscriptions</h2>
                <span className="text-sm text-muted">
                  Sorted by monthly cost
                </span>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {[...subscriptions]
                  .sort((a, b) => b.monthlyAmount - a.monthlyAmount)
                  .map((sub) => (
                    <SubCard
                      key={sub.id}
                      subscription={sub}
                      onCancel={handleCancel}
                    />
                  ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
