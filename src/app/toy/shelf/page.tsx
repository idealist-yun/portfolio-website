import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import ToyShelf from "@/components/toy/ToyShelf";

export const metadata: Metadata = { title: "Toy (bookshelf sample) — Ian Lee", robots: { index: false } };

export default function ToyShelfSample() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader wide eyebrow="Toy · sample B" title="Pull a book off the shelf." lede="Each one is a thing I made for fun. Pick a spine to open it." />
      <ToyShelf />
    </div>
  );
}
