"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = { pages: string[]; pdf?: string; title: string; single?: boolean };

// Inline book viewer: two-page spread on wide screens, single page on narrow ones.
export default function PageReader({ pages, pdf, title, single = false }: Props) {
  const [i, setI] = useState(0);
  const [spread, setSpread] = useState(false);
  const touch = useRef<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const step = spread ? 2 : 1;
  const last = pages.length - 1;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => setSpread(!single && mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [single]);

  const left = spread ? i - (i % 2) : i;
  const go = useCallback((d: number) => setI(Math.min(last, Math.max(0, left + d * step))), [last, left, step]);

  const shown = spread ? pages.slice(left, left + 2) : [pages[i]];
  const end = Math.min(last + 1, left + shown.length);

  return (
    <div
      ref={box}
      tabIndex={0}
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      }}
      className="mt-6 rounded-xl bg-[#1c1b19] p-3 outline-none sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-white/70">
        <span>{title}</span>
        {pdf && <a href={pdf} download className="hover:text-white hover:underline">Download PDF</a>}
      </div>
      <div
        className="relative flex items-center justify-center gap-1"
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        {shown.map((src, n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={`${title}, page ${left + n + 1}`} className="h-auto w-full min-w-0 animate-[pageIn_.25s_ease-out] bg-white shadow-xl" style={{ maxWidth: spread ? "50%" : "100%" }} />
        ))}
        <button type="button" onClick={() => go(-1)} disabled={left === 0} aria-label="Previous page" className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-xl text-white disabled:opacity-0 sm:left-3">‹</button>
        <button type="button" onClick={() => go(1)} disabled={left + step > last} aria-label="Next page" className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-xl text-white disabled:opacity-0 sm:right-3">›</button>
      </div>
      <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-wider text-white/70">
        {end > left + 1 ? `${left + 1}–${end}` : left + 1} / {pages.length}
      </p>
      <style>{`@keyframes pageIn{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
