import type { Metadata } from "next";
import JourneyMultiverse from "@/components/JourneyMultiverse";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Journey — Ian Lee" };

export default function JourneyPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-6 py-16">
      <PageHeader wide eyebrow="Journey" title="One line, many worlds." lede="A main line from 2017 that branched wherever the same way of working met a new world." />
      <JourneyMultiverse />
    </div>
  );
}
