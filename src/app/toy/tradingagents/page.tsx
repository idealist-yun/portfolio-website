import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "TradingAgents Lite — Ian Lee" };

export default function TradingAgentsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link href="/toy" className="font-mono text-[11px] uppercase tracking-wider text-muted hover:text-accent">← Toy</Link>
      <div className="mt-6">
        <PageHeader wide eyebrow="Research agent · Working prototype" title="TradingAgents Lite" lede="Watch a team of AI analysts research a stock. Pick a stock from the list and follow the data, analyst, debate, trader, risk and chief stages." />
      </div>
      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <iframe src="/toy-demo/tradingagents/index.html" title="TradingAgents Lite (demo)" className="block h-[85vh] min-h-[560px] w-full" />
      </div>
      <p className="mt-3 max-w-none text-sm text-muted">
        A demo on sample prices for three example stocks, so the numbers are not real market data. It writes research notes only and never places orders. This is not investment advice.
      </p>
    </div>
  );
}
