"use client";

import type { Subscription } from "@/lib/types";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const palette = ["#22c55e", "#ef4444", "#f59e0b", "#38bdf8", "#a855f7"];

export default function CategoryChart({
  subscriptions,
}: {
  subscriptions: Subscription[];
}) {
  const totals = subscriptions.reduce<Record<string, number>>((acc, sub) => {
    acc[sub.category] = (acc[sub.category] || 0) + sub.monthlyAmount;
    return acc;
  }, {});

  const data = Object.entries(totals).map(([name, value]) => ({
    name,
    value: Number(value.toFixed(2)),
  }));

  return (
    <div className="surface-card rounded-3xl p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">
        Category Breakdown
      </p>
      <div className="mt-6 grid gap-6 md:grid-cols-[200px_1fr]">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={4}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={palette[index % palette.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4 text-sm">
          {data.map((entry, index) => (
            <div key={entry.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: palette[index % palette.length] }}
                />
                <span className="text-muted">{entry.name}</span>
              </div>
              <span className="text-white">${entry.value.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
