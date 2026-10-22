import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import ToyCrate from "@/components/toy/ToyCrate";

export const metadata: Metadata = { title: "Toy (record crate sample) — Ian Lee", robots: { index: false } };

export default function ToyLpSample() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader wide eyebrow="Toy · sample A" title="Flip through the crate." lede="Pick a record to pull it out and read the sleeve." />
      <ToyCrate />
    </div>
  );
}
