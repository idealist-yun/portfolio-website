import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import ToyCrate from "@/components/toy/ToyCrate";

export const metadata: Metadata = { title: "Toy (record bin sample) — Ian Lee", robots: { index: false } };

export default function ToyLpSample() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <PageHeader wide eyebrow="Toy" title="Things I make for fun." lede="Flip through the bin. Each record is a project with no client and no deadline." />
      <ToyCrate />
    </div>
  );
}
