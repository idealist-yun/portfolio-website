import type { Metadata } from "next";
import Link from "next/link";
import { journey, universeOf } from "@/data/concept";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Journey — Ian Lee" };

export default function JourneyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader
        eyebrow="Journey"
        title="How I got here."
        lede="From two degrees at once, through design thinking, data, an army company, a thesis and a company of my own to build."
      />
      <ol className="relative border-l border-border pl-8">
        {journey.map((j) => (
          <li key={j.year + j.title} className="relative pb-12 last:pb-0">
            <span
              className="absolute -left-[2.45rem] top-2 h-3.5 w-3.5 rounded-full ring-4 ring-background"
              style={{ background: universeOf(j.universe).color }}
            />
            <p className="font-serif text-5xl leading-none text-accent">{j.year}</p>
            <h2 className="mt-3 font-serif text-2xl text-foreground">{j.title}</h2>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{j.place}</p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{j.note}</p>
          </li>
        ))}
      </ol>
      <p className="mt-16 max-w-xl text-sm text-muted">
        This page will grow: each chapter will list its projects, leadership, and what I learned there.{" "}
        <Link href="/project" className="text-accent underline underline-offset-4">See the work →</Link>
      </p>
    </div>
  );
}
