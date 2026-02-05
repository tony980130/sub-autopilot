"use client";

import Link from "next/link";
import { CreditCard } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Savings", href: "/savings" },
];

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-6 px-6 py-6 md:px-12">
      <Link href="/" className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0f2718] text-green-400 glow">
          <CreditCard className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted">SubZero</p>
          <p className="text-lg font-semibold">Subscription Autopilot</p>
        </div>
      </Link>
      <nav className="flex items-center gap-5 text-sm text-muted">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="transition-colors hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
