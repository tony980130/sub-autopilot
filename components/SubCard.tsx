"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Subscription } from "@/lib/types";
import { ArrowUpRight, Bell, XCircle } from "lucide-react";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

const isRenewalSoon = (date: string) => {
  const now = new Date();
  const next = new Date(date);
  const diff = (next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
  return diff >= 0 && diff <= 7;
};

export default function SubCard({
  subscription,
  onCancel,
}: {
  subscription: Subscription;
  onCancel?: (id: string) => void;
}) {
  const [isCancelling, setIsCancelling] = useState(false);
  const [isCancelled, setIsCancelled] = useState(
    subscription.status === "cancelled"
  );

  const handleCancel = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isCancelled || isCancelling) return;
    setIsCancelling(true);
    setTimeout(() => {
      setIsCancelling(false);
      setIsCancelled(true);
      onCancel?.(subscription.id);
    }, 520);
  };

  return (
    <div
      className={`group relative rounded-3xl border border-[#1e1e1e] bg-[#0f0f0f] p-6 transition hover:border-[#2b2b2b] ${
        isCancelling ? "animate-cancel" : ""
      } ${isCancelled ? "opacity-60" : ""}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#121212]">
            <Image
              src={subscription.logoUrl}
              alt={subscription.serviceName}
              width={32}
              height={32}
              className="rounded"
            />
          </div>
          <div>
            <p className="text-base font-semibold text-white">
              {subscription.serviceName}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">
              {subscription.category}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold text-white">
            {currency.format(subscription.monthlyAmount)}
          </p>
          <p className="text-xs text-muted">per month</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted">
          <Bell className="h-4 w-4" />
          <span>Next bill {formatDate(subscription.nextBillingDate)}</span>
        </div>
        {isRenewalSoon(subscription.nextBillingDate) ? (
          <span className="badge badge-red">Renewing soon</span>
        ) : (
          <span className="badge badge-green">Active</span>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <Link
          href={`/sub/${subscription.id}`}
          className="flex items-center gap-2 text-sm text-green-300"
        >
          View details <ArrowUpRight className="h-4 w-4" />
        </Link>
        <button
          onClick={handleCancel}
          className="flex items-center gap-2 text-sm text-red transition hover:text-red/80"
        >
          <XCircle className="h-4 w-4" />
          {isCancelled ? "Cancelled" : "Cancel"}
        </button>
      </div>
    </div>
  );
}
