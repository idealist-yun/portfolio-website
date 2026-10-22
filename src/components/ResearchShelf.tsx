"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { research, type ResearchItem, type ResearchStatus } from "@/data/research";
import { placement } from "@/data/researchMap";

// Spine color follows the domain, so the shelf reads like the matrix above it.
const domainColor: Record<string, string> = {
  "Disability & Accessibility": "#34508f",
  "Military & HR": "#3d6a49",
  "Industrial Engineering": "#8a5a2b",
  Healthcare: "#8a3a4a",
  "Consumer Experience": "#9c7a1d",
  "Public Communication": "#2f7f96",
};
const shelves: { status: ResearchStatus; label: string; note: string }[] = [
  { status: "Published", label: "Published", note: "Bound and on the record" },
  { status: "In Progress", label: "In progress", note: "Bookmarked, still being written" },
  { status: "Planned", label: "Planned", note: "Spines still blank" },
];

// A stable spread of thickness and height so the row looks shelved by hand.
const widths = [58, 46, 66, 52, 62, 48, 70, 54, 60];
const heights = [286, 268, 296, 276, 262, 290, 272, 282, 266];

function Spine({ item, i, picked, onPick }: { item: ResearchItem; i: number; picked: boolean; onPick: () => void }) {
  const name = placement[item.slug]?.short ?? item.title;
  const color = domainColor[item.topics[0]] ?? "#444";
  const w = widths[i % widths.length];
  const h = Math.max(heights[(i * 2 + 1) % heights.length], 104 + name.length * 8.6);
  const published = item.status === "Published";
  const planned = item.status === "Planned";
  const ink = planned ? color : "#f3ead2";
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={picked}
      aria-label={`${name}, ${item.status}`}
      className="group relative shrink-0 rounded-t-[3px] text-left transition-transform duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      style={{
        width: w,
        height: h,
        transform: picked ? "translateY(-24px)" : undefined,
        background: planned ? "#e6dfcd" : color,
        boxShadow: planned
          ? `inset 0 0 0 1.5px ${color}66, inset -4px 0 6px rgba(0,0,0,.08)`
          : "inset -6px 0 9px rgba(0,0,0,.28), inset 3px 0 4px rgba(255,255,255,.14)",
        borderStyle: planned ? "dashed" : undefined,
      }}
    >
      {/* bands, thicker on bound volumes */}
      <span className="absolute inset-x-2 top-4 block" style={{ height: published ? 3 : 1.5, background: ink, opacity: 0.6 }} />
      <span className="absolute inset-x-2 top-7 block h-px" style={{ background: ink, opacity: 0.4 }} />
      <span
        className="absolute inset-x-0 top-12 flex justify-center font-serif text-[17px] leading-none [text-orientation:mixed] [writing-mode:vertical-rl]"
        style={{ color: ink, height: h - 90, whiteSpace: "nowrap" }}
      >
        {name}
      </span>
      <span className="absolute inset-x-2 bottom-4 block h-px" style={{ background: ink, opacity: 0.4 }} />
      <span className="absolute inset-x-2 bottom-6 block" style={{ height: published ? 3 : 1.5, background: ink, opacity: 0.6 }} />
      {/* a ribbon hangs out of books that are still being written */}
      {item.status === "In Progress" && <span className="absolute -bottom-3 right-3 h-8 w-2.5 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)]" aria-hidden />}
    </button>
  );
}

export default function ResearchShelf() {
  const first = research.find((r) => r.status === "Published") ?? research[0];
  const [slug, setSlug] = useState(first.slug);
  const cur = research.find((r) => r.slug === slug)!;
  const color = domainColor[cur.topics[0]] ?? "#444";
  const link = cur.href ?? `/research/${cur.slug}`;

  return (
    <div>
      <div className="overflow-x-auto pb-3">
        <div className="flex min-w-max items-end gap-8 px-2 pt-2">
          {shelves.map((sh, gi) => {
            const items = research.filter((r) => r.status === sh.status);
            if (items.length === 0) return null;
            const offset = gi === 0 ? 0 : gi === 1 ? 3 : 5;
            return (
              <section key={sh.status} aria-label={sh.label} className="flex flex-col">
                <div className="mb-8 flex items-baseline gap-2 border-b border-border pb-1.5">
                  <h3 className="font-serif text-lg text-foreground">{sh.label}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{items.length}</span>
                </div>
                <div className="flex items-end gap-1.5">
                  {items.map((r, i) => <Spine key={r.slug} item={r} i={i + offset} picked={slug === r.slug} onPick={() => setSlug(r.slug)} />)}
                </div>
              </section>
            );
          })}
        </div>
        <div className="mt-0 h-4 min-w-full rounded-sm bg-[#8a6038] shadow-[0_10px_14px_-6px_rgba(0,0,0,0.4),inset_0_2px_0_rgba(255,255,255,0.14)]" />
      </div>

      <article className="mt-10 grid items-start gap-8 rounded-lg border border-border p-6 sm:p-8 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border" style={{ background: color }}>
          {cur.images?.[0] ? (
            <Image src={cur.images[0]} alt={cur.title} fill sizes="(min-width: 768px) 340px, 100vw" className="object-cover" />
          ) : (
            <div className="flex h-full items-end p-5"><span className="font-serif text-2xl leading-tight text-[#f3ead2]">{placement[cur.slug]?.short ?? cur.title}</span></div>
          )}
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{[cur.status, cur.venue, cur.date].filter(Boolean).join(" · ")}</p>
          <h3 className="mt-2 font-serif text-2xl leading-snug text-foreground">{cur.title}</h3>
          <p className="mt-3 text-[15px] leading-[1.65] text-foreground/80">{cur.summary}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">{cur.topics.join(" · ")}</p>
          <Link href={link} className="mt-4 inline-block font-mono text-[11px] uppercase tracking-wider text-accent underline underline-offset-4">Read more →</Link>
        </div>
      </article>
    </div>
  );
}
