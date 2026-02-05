"use client";

export default function SavingsCard({
  title,
  value,
  helper,
}: {
  title: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="surface-card rounded-3xl p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">{title}</p>
      <p className="mt-4 text-4xl font-semibold text-green">{value}</p>
      <p className="mt-2 text-sm text-muted">{helper}</p>
    </div>
  );
}
