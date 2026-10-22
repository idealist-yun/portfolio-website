"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { toys, type Toy } from "@/data/toys";
import ToyDetail from "./ToyDetail";

// One accent per record: the center label of the vinyl and the tab on the divider.
const accent: Record<string, string> = {
  "Pendleton Revolution": "#8c2f39",
  "TradingAgents Lite": "#1f6f68",
  "dots.mag": "#3a2fa0",
  "TOM@Penn: Guided Hands": "#d1492e",
  "Wand pen": "#7a5230",
};
const short: Record<string, string> = {
  "Pendleton Revolution": "Pendleton",
  "TradingAgents Lite": "TradingAgents",
  "dots.mag": "dots.mag",
  "TOM@Penn: Guided Hands": "Guided Hands",
  "Wand pen": "Wand pen",
};

function Cover({ toy }: { toy: Toy }) {
  if (toy.image) {
    return <Image src={toy.image} alt="" fill sizes="(min-width: 768px) 360px, 80vw" className={toy.contain ? "object-contain" : "object-cover"} />;
  }
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="400" height="400" fill="#2c2016" />
      <rect width="400" height="400" fill="url(#wood)" opacity=".5" />
      <defs>
        <pattern id="wood" width="400" height="14" patternUnits="userSpaceOnUse"><path d="M0 7 Q100 3 200 7 T400 7" fill="none" stroke="#000" strokeOpacity=".25" strokeWidth="1.2" /></pattern>
        <linearGradient id="rod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9b98a" /><stop offset="1" stopColor="#a47a49" /></linearGradient>
      </defs>
      <g transform="rotate(-38 200 200)">
        <path d="M60 206 L330 197 Q342 200 330 203 Z" fill="url(#rod)" />
        <rect x="330" y="190" width="40" height="20" rx="5" fill="#7a5230" />
        <rect x="338" y="190" width="4" height="20" fill="#2c2016" opacity=".5" />
        <rect x="350" y="190" width="4" height="20" fill="#2c2016" opacity=".5" />
        <circle cx="60" cy="203" r="2.5" fill="#f0d9a8" />
      </g>
      <text x="28" y="362" fill="#e9d9bd" fontSize="40" fontFamily="var(--font-serif, Georgia, serif)">Wand pen</text>
    </svg>
  );
}

export default function ToyCrate() {
  const [open, setOpen] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const count = toys.length;
  // The bin is a loop: after the last record comes the first, and Previous from the first wraps to the last.
  const go = useCallback((n: number) => setOpen(((n % count) + count) % count), [count]);
  const bin = useRef<HTMLDivElement>(null);
  const wheel = useRef({ acc: 0, last: 0 });
  const openRef = useRef(0);
  useEffect(() => { openRef.current = open; }, [open]);

  // Scrolling the wheel over the records flips through them; the rest of the page scrolls as usual.
  useEffect(() => {
    const el = bin.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const w = wheel.current;
      const now = performance.now();
      w.acc += Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(w.acc) >= 36 && now - w.last > 130) {
        go(openRef.current + (w.acc > 0 ? 1 : -1));
        w.acc = 0;
        w.last = now;
      }
    };
    let startX = 0;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(openRef.current + (dx < 0 ? 1 : -1));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [go]);

  const cur = toys[open];

  return (
    <div
      ref={root}
      tabIndex={0}
      aria-label="Record bin. Use the arrow keys to flip through."
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(open + 1); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(open - 1); }
      }}
      className="grid items-center gap-10 outline-none md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16"
    >
      {/* the bin */}
      <div ref={bin} className="relative mx-auto w-full max-w-[560px] select-none pt-[118px]" aria-label="Scroll or swipe to flip through the records">
        <style>{`@keyframes lp-spin{to{transform:rotate(360deg)}}`}</style>
        <div className="relative aspect-square w-[80%] [perspective:1400px]">
          {toys.map((t, i) => {
            const k = (i - open + count) % count; // 0 = in front, 1.. = behind it in the bin
            const color = accent[t.title] ?? "#444";
            const front = k === 0;
            const style: React.CSSProperties =
              k < 0
                ? { transform: "translateY(55%) rotateX(38deg) scale(.96)", opacity: 0, pointerEvents: "none" }
                : { transform: `translateY(${-k * 8}%) scale(${1 - k * 0.06})`, opacity: k > 3 ? 0 : 1, pointerEvents: k > 3 ? "none" : undefined, filter: front ? undefined : `brightness(${1 - k * 0.1})` };
            return (
              <div
                key={t.title}
                className="absolute inset-x-0 bottom-0 transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{ ...style, zIndex: 50 - k, width: "100%", paddingTop: "calc(100% - 0px)" , height: 0 }}
              >
                <div className="absolute inset-0">
                  {/* the vinyl slides out from behind the front sleeve */}
                  <div
                    aria-hidden
                    className={`absolute left-0 top-[6%] z-0 aspect-square w-[88%] rounded-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${front ? "motion-safe:animate-[lp-spin_9s_linear_infinite]" : ""}`}
                    style={{
                      transform: front ? "translateX(40%)" : "translateX(4%)",
                      background: "repeating-radial-gradient(circle at 50% 50%, #151410 0 2px, #1d1c17 2px 3px)",
                      boxShadow: "0 0 0 1px #000, 0 10px 28px -10px rgba(0,0,0,.6)",
                    }}
                  >
                    <span className="absolute inset-[34%] flex items-center justify-center rounded-full text-center" style={{ background: color }}>
                      <span className="px-1 font-mono text-[8px] uppercase leading-tight tracking-wider text-white/90">{short[t.title]}</span>
                    </span>
                    <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e9e4d6]" />
                    <span className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 20deg, transparent 0 20%, rgba(255,255,255,.08) 25%, transparent 32% 70%, rgba(255,255,255,.06) 76%, transparent 82%)" }} />
                  </div>
                  {/* the sleeve */}
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={t.title}
                    tabIndex={-1}
                    className="absolute inset-0 z-10 overflow-hidden rounded-[2px] bg-[#222] text-left shadow-[0_22px_40px_-18px_rgba(30,22,10,.65),0_2px_0_rgba(255,255,255,.12)_inset]"
                  >
                    <Cover toy={t} />
                    <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.14),transparent_28%,transparent_72%,rgba(0,0,0,.14))]" />
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-black/25" />
                  </button>
                  {/* divider tab, visible when the record is behind the front one */}
                  <button
                    type="button"
                    onClick={() => go(i)}
                    tabIndex={-1}
                    className="absolute -top-[26px] left-4 z-0 rounded-t-[4px] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white"
                    style={{ background: color, opacity: front ? 0 : 1 }}
                    aria-hidden
                  >
                    {short[t.title]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        {/* bin lip */}
        <div className="relative z-[60] -mt-2 h-4 rounded-b-[3px] bg-[#1e1b16] shadow-[0_14px_20px_-10px_rgba(0,0,0,.5)]" />
        <div className="mt-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
          <button type="button" onClick={() => go(open - 1)} className="py-1 hover:text-accent">← Previous</button>
          <span>{open + 1} / {toys.length}</span>
          <button type="button" onClick={() => go(open + 1)} className="py-1 hover:text-accent">Next →</button>
        </div>
      </div>

      {/* sleeve notes */}
      <div key={cur.title} className="animate-[notesIn_.45s_ease-out]">
        <ToyDetail toy={cur} />
        <style>{`@keyframes notesIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
      </div>
    </div>
  );
}
