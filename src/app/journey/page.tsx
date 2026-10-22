import type { Metadata } from "next";
import JourneyMultiverse from "@/components/JourneyMultiverse";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Journey — Ian Lee" };

export default function JourneyPage() {
  return (
    <div className="py-16">
      <JourneyMultiverse
        hero={<PageHeader wide eyebrow="Journey" title="Many worlds. One evolving way of working." lede="Each new domain changed the method, and each method opened the next." />}
      />
    </div>
  );
}
