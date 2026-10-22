"use client";

import Image from "next/image";
import { useState } from "react";
import { toys } from "@/data/toys";
import ToyDetail from "./ToyDetail";

// Each book gets its own binding: color, thickness and height.
const bindings: Record<string, { bg: string; ink: string; w: number; h: number }> = {
  "Pendleton Revolution": { bg: "#6e2630", ink: "#f0d9a8", w: 84, h: 292 },
  "TradingAgents Lite": { bg: "#1f3b3a", ink: "#cfe3dc", w: 64, h: 268 },
  "dots.mag": { bg: "#2f2a86", ink: "#ffffff", w: 56, h: 246 },
  "TOM@Penn: Guided Hands": { bg: "#c8442b", ink: "#fff1e6", w: 76, h: 280 },
  "Wand pen": { bg: "#3b2a1c", ink: "#e9d9bd", w: 44, h: 232 },
};

export default function ToyShelf() {
  const [open, setOpen] = useState<number | null>(0);
  const cur = open != null ? toys[open] : null;

  return (
    <div>
      <div className="mt-8 overflow-x-auto pb-2">
        <div className="mx-auto w-fit min-w-full">
          <div className="flex items-end justify-center gap-1.5 px-6 pt-8">
            {toys.map((t, i) => {
              const b = bindings[t.title] ?? { bg: "#444", ink: "#eee", w: 60, h: 250 };
              const picked = open === i;
              return (
                <button
                  key={t.title}
                  type="button"
                  onClick={() => setOpen(picked ? null : i)}
                  aria-label={t.title}
                  aria-pressed={picked}
                  className="group relative shrink-0 rounded-t-[3px] shadow-[inset_-5px_0_8px_rgba(0,0,0,0.25),inset_3px_0_4px_rgba(255,255,255,0.12)] transition-transform duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  style={{ width: b.w, height: b.h, background: b.bg, transform: picked ? "translateY(-26px)" : undefined }}
                >
                  <span className="absolute inset-x-2 top-4 h-[3px]" style={{ background: b.ink, opacity: 0.55 }} />
                  <span className="absolute inset-x-2 top-7 h-px" style={{ background: b.ink, opacity: 0.35 }} />
                  <span className="absolute inset-x-0 top-14 flex justify-center font-serif text-[19px] leading-none [writing-mode:vertical-rl] [text-orientation:mixed]" style={{ color: b.ink, height: b.h - 96 }}>{t.title}</span>
                  <span className="absolute inset-x-2 bottom-4 h-px" style={{ background: b.ink, opacity: 0.35 }} />
                  <span className="absolute inset-x-2 bottom-7 h-[3px]" style={{ background: b.ink, opacity: 0.55 }} />
                </button>
              );
            })}
            {/* a few decorations that make it a shelf */}
            <span aria-hidden className="mb-0 ml-3 h-[120px] w-[52px] rounded-t-full bg-[#7a8f6a]/60" />
          </div>
          <div className="h-5 rounded-sm bg-[#8a6038] shadow-[0_10px_16px_-6px_rgba(0,0,0,0.4)]" />
        </div>
      </div>

      {cur && (
        <div className="mx-auto mt-10 grid max-w-4xl items-start gap-8 rounded-lg border border-border p-6 sm:p-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-black">
            {cur.image ? (
              <Image src={cur.image} alt={cur.title} fill sizes="(min-width: 768px) 380px, 100vw" className={cur.contain ? "object-contain" : "object-cover"} />
            ) : (
              <div className="flex h-full items-end bg-[#3b2a1c] p-6"><span className="font-serif text-4xl leading-none text-[#e9d9bd]">{cur.title}</span></div>
            )}
          </div>
          <ToyDetail toy={cur} />
        </div>
      )}
    </div>
  );
}
