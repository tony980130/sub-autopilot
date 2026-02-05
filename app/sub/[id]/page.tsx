"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import type { Subscription } from "@/lib/types";
import { mockSubscriptions } from "@/lib/mock-subscriptions";
import { ArrowLeft, CalendarClock, ExternalLink, ShieldCheck } from "lucide-react";

const STORAGE_KEY = "subzero_subscriptions";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export default function SubscriptionDetailPage() {
  const params = useParams<{ id: string }>();
  const [subscription, setSubscription] = useState<Subscription | null>(null);

  useEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem(STORAGE_KEY)
        : null;
    const data = stored ? (JSON.parse(stored) as Subscription[]) : [];
    const found = data.find((sub) => sub.id === params.id);
    setSubscription(found || mockSubscriptions.find((sub) => sub.id === params.id) || null);
  }, [params.id]);

  const billingHistory = useMemo(() => {
    if (!subscription) return [];
    const next = new Date(subscription.nextBillingDate);
    return Array.from({ length: 4 }).map((_, index) => {
      const date = new Date(next);
      date.setMonth(date.getMonth() - (index + 1));
      return {
        id: `${subscription.id}_${index}`,
        date: formatDate(date.toISOString()),
        amount: currency.format(subscription.amount),
        status: "Paid",
      };
    });
  }, [subscription]);

  if (!subscription) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <Header />
        <main className="px-6 py-20 md:px-12 lg:px-20">
          <p className="text-2xl font-semibold">Subscription not found</p>
          <Link href="/dashboard" className="mt-4 inline-flex text-green">
            Back to dashboard
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <main className="space-y-10 px-6 pb-20 md:px-12 lg:px-20">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>

        <section className="surface-card rounded-3xl p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">{subscription.category}</p>
              <h1 className="mt-2 text-4xl font-semibold">{subscription.serviceName}</h1>
              <p className="mt-2 text-sm text-muted">Next billing on {formatDate(subscription.nextBillingDate)}</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-semibold text-white">
                {currency.format(subscription.amount)}
              </p>
              <p className="text-sm text-muted">{subscription.frequency} plan</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="glass rounded-2xl p-4">
              <CalendarClock className="h-5 w-5 text-green" />
              <p className="mt-3 text-sm text-muted">Monthly equivalent</p>
              <p className="text-xl font-semibold text-white">
                {currency.format(subscription.monthlyAmount)}
              </p>
            </div>
            <div className="glass rounded-2xl p-4">
              <ShieldCheck className="h-5 w-5 text-green" />
              <p className="mt-3 text-sm text-muted">Status</p>
              <p className="text-xl font-semibold text-white capitalize">
                {subscription.status}
              </p>
            </div>
            <div className="glass rounded-2xl p-4">
              <ExternalLink className="h-5 w-5 text-green" />
              <p className="mt-3 text-sm text-muted">Cancel link</p>
              <a
                href={subscription.cancelUrl}
                className="text-sm text-green-300"
                target="_blank"
                rel="noreferrer"
              >
                Open cancellation portal
              </a>
            </div>
          </div>
        </section>

        <section className="surface-card rounded-3xl p-8">
          <h2 className="text-xl font-semibold">Billing history</h2>
          <div className="mt-6 space-y-4">
            {billingHistory.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-[#1f1f1f] bg-[#101010] px-4 py-3"
              >
                <div>
                  <p className="text-sm text-white">{item.date}</p>
                  <p className="text-xs text-muted">{item.status}</p>
                </div>
                <span className="text-sm text-white">{item.amount}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
