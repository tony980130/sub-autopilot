import Link from "next/link";
import Header from "@/components/Header";
import ScanButton from "@/components/ScanButton";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <main className="px-6 pb-20 pt-8 md:px-12 lg:px-20">
        <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#1f1f1f] bg-[#101010] px-4 py-2 text-xs uppercase tracking-[0.3em] text-muted">
              Built to cut your burn
              <span className="badge badge-green">Live</span>
            </div>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              SubZero turns hidden subscriptions into money you keep.
            </h1>
            <p className="text-lg text-muted md:text-xl">
              Connect Gmail, surface every subscription, and act on AI-powered
              savings suggestions. See your monthly burn in one view.
            </p>
            <div className="grid gap-4 md:grid-cols-[1fr_auto]">
              <ScanButton
                href="/dashboard?scan=1"
                label="Connect Gmail"
                subLabel="Launch scan"
              />
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#1f1f1f] px-6 py-4 text-sm text-muted transition hover:border-[#2b2b2b] hover:text-white"
              >
                View demo dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="surface-card rounded-3xl p-6 lg:p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Monthly burn preview
            </p>
            <p className="mt-4 text-5xl font-semibold text-white">$317.28</p>
            <p className="text-sm text-muted">19 subscriptions detected</p>
            <div className="mt-8 space-y-4">
              {[
                { name: "Adobe", amount: "$59.99", tag: "High spend" },
                { name: "Peloton", amount: "$44.00", tag: "Renewing soon" },
                { name: "Netflix", amount: "$15.99", tag: "Active" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl border border-[#1f1f1f] bg-[#0f0f0f] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted">{item.tag}</p>
                  </div>
                  <span className="text-sm text-white">{item.amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-[#0e1e14] px-4 py-3 text-sm text-green">
              Save $42.50 this month by trimming overlaps
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
