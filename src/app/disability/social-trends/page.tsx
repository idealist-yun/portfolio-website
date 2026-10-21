import type { Metadata } from "next";
import Link from "next/link";
import Body from "@/components/Body";
import PageReader from "@/components/PageReader";
import { PageHeader } from "@/components/ui";
import { projects } from "@/data/projects";
import { trendPages, trendPdf, trendTitle } from "@/data/trend2023";

export const metadata: Metadata = { title: "2023 Social Trends — Ian Lee" };

const origin = projects.find((p) => p.slug === "disability-as-market")!;
const beginning = origin.sections.find((s) => s.heading === "Beginning")!;
// The first Beginning paragraph is my own motive (shown on the Disability page); the rest is about the book.
const bookIntro = beginning.body.slice(1).filter((b) => typeof b === "string" || "img" in b);

export default function SocialTrendsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 [&_p]:max-w-none">
      <Link href="/disability" className="font-mono text-[11px] uppercase tracking-wider text-muted hover:text-accent">← Disability</Link>
      <div className="mt-6">
        <PageHeader wide eyebrow="Book chapter · 2023" title="2023 Social Trends" lede="Disability & Universal Design, reinterpreted through universality and market logic." />
      </div>
      <Body items={bookIntro} alt={origin.title} />
      <PageReader pages={trendPages} pdf={trendPdf} title={trendTitle} />
    </div>
  );
}
