import type { Metadata } from "next";
import JourneyMultiverse from "@/components/JourneyMultiverse";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Journey — Ian Lee" };

export default function JourneyPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-6 py-16">
      <PageHeader wide eyebrow="Journey" title="Many worlds. One evolving way of working." lede="Each new domain changed the method — and each method opened the next." />
      <JourneyMultiverse />
    </div>
  );
}
