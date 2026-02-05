"use client";

import type { Recommendation } from "@/lib/types";

const tagStyles: Record<string, string> = {
  overlap: "badge badge-amber",
  unused: "badge badge-red",
  downgrade: "badge badge-green",
  annual: "badge badge-green",
};

export default function RecommendationCard({
  recommendation,
}: {
  recommendation: Recommendation;
}) {
  return (
    <div className="surface-card rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <p className="text-base font-semibold text-white">
          {recommendation.title}
        </p>
        {recommendation.tag ? (
          <span className={tagStyles[recommendation.tag] || "badge badge-amber"}>
            {recommendation.tag}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-sm text-muted">{recommendation.detail}</p>
      <p className="mt-4 text-sm font-semibold text-green">
        {recommendation.impact}
      </p>
    </div>
  );
}
