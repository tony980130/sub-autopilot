"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";

type ScanButtonProps = {
  onScan?: () => Promise<void> | void;
  label?: string;
  subLabel?: string;
  loading?: boolean;
  href?: string;
};

export default function ScanButton({
  onScan,
  label = "Scan Gmail",
  subLabel = "Detect subscriptions in seconds",
  loading,
  href,
}: ScanButtonProps) {
  const [internalLoading, setInternalLoading] = useState(false);
  const isLoading = loading ?? internalLoading;

  const handleClick = async () => {
    if (!onScan) {
      return;
    }
    setInternalLoading(true);
    await onScan();
    setInternalLoading(false);
  };

  const content = (
    <>
      <div className="flex items-center gap-4">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#1f3d29] bg-[#0d1a12] text-green-400 ${
            isLoading ? "animate-scan" : ""
          }`}
        >
          {isLoading ? (
            <LoaderCircle className="h-5 w-5 animate-spin" />
          ) : (
            <ArrowRight className="h-5 w-5" />
          )}
        </span>
        <div>
          <p className="text-base font-semibold text-white">{label}</p>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            {subLabel}
          </p>
        </div>
      </div>
      <span className="text-xs text-green-300">Secure OAuth</span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group relative flex w-full items-center justify-between gap-4 rounded-2xl border border-[#1f3d29] bg-[#0f1f16] px-6 py-4 text-left transition hover:border-[#2b5f3c] hover:bg-[#112a1c]"
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className="group relative flex w-full items-center justify-between gap-4 rounded-2xl border border-[#1f3d29] bg-[#0f1f16] px-6 py-4 text-left transition hover:border-[#2b5f3c] hover:bg-[#112a1c] disabled:opacity-70"
    >
      {content}
    </button>
  );
}
