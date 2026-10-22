"use client";

import Image from "next/image";
import { useState } from "react";
import { toys } from "@/data/toys";
import ToyDetail from "./ToyDetail";

// Sleeve colors for covers that have no artwork.
const plain: Record<string, string> = { "Wand pen": "#3b2a1c" };

export default function ToyCrate() {
  const [open, setOpen] = useState(0);
  const cur = toys[open];

  return (
    <div>
      {/* the crate */}
      <div className="relative mx-auto mt-6 max-w-5xl select-none" onKeyDown={(e) => {
        if (e.key === "ArrowRight") setOpen((v) => Math.min(toys.length - 1, v + 1));
        if (e.key === "ArrowLeft") setOpen((v) => Math.max(0, v - 1));
      }} tabIndex={0} aria-label="Record crate, use arrow keys to flip">
        <div className="relative h-[330px] overflow-hidden px-4 sm:px-10">
          {toys.map((t, i) => {
            const picked = i === open;
            const spread = 112; // px between sleeves
            const x = i * spread;
            return (
              <button
                key={t.title}
                type="button"
                onClick={() => setOpen(i)}
                aria-label={t.title}
                className="absolute bottom-0 block h-[236px] w-[236px] transition-transform duration-300 ease-out focus:outline-none"
                style={{
                  left: `calc(50% - ${(toys.length * spread) / 2 - 24}px + ${x}px - 118px)`,
                  transform: picked ? "translateY(-70px) rotate(-1deg)" : `translateY(${i < open ? -6 : 0}px) rotate(${(i - open) * 0.6}deg)`,
                  zIndex: picked ? 40 : 10 + i,
                }}
              >
                {/* vinyl peeking out of the picked sleeve */}
                {picked && <span className="absolute right-[-26px] top-3 z-0 h-[212px] w-[212px] rounded-full bg-[#14130f] shadow-[inset_0_0_0_10px_#1c1b16,inset_0_0_0_52px_#14130f]"><span className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" /></span>}
                <span className="relative z-10 block h-full w-full overflow-hidden rounded-[3px] border border-black/20 bg-[#222] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.55)]">
                  {t.image ? (
                    <Image src={t.image} alt="" fill sizes="236px" className={t.contain ? "object-contain" : "object-cover"} />
                  ) : (
                    <span className="flex h-full items-end p-4 font-serif text-2xl leading-none text-[#e9d9bd]" style={{ background: plain[t.title] ?? "#2a2a2a" }}>{t.title}</span>
                  )}
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-8 text-left font-mono text-[10px] uppercase tracking-wider text-white/90">{t.title}</span>
                </span>
              </button>
            );
          })}
          {/* crate front panel */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 h-[96px] rounded-b-md border-t-4 border-[#6e4b2a] bg-[#8a6038] shadow-[0_-10px_20px_rgba(0,0,0,0.25)]">
            <div className="mx-auto mt-5 w-fit rounded-sm bg-[#e9d9bd] px-5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#3b2a1c]">Things I make for fun</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted">
          <button type="button" onClick={() => setOpen((v) => Math.max(0, v - 1))} className="px-2 py-1 hover:text-accent" aria-label="Previous">←</button>
          <span>{open + 1} / {toys.length}</span>
          <button type="button" onClick={() => setOpen((v) => Math.min(toys.length - 1, v + 1))} className="px-2 py-1 hover:text-accent" aria-label="Next">→</button>
        </div>
      </div>

      {/* the sleeve notes */}
      <div className="mx-auto mt-10 max-w-3xl rounded-lg border border-border bg-background/60 p-6 sm:p-8">
        <ToyDetail toy={cur} />
      </div>
    </div>
  );
}
