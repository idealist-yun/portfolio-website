"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = { pages: string[]; pdf: string; title: string; label?: string };

export default function PageReader({ pages, pdf, title, label = "Read the chapter" }: Props) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const last = pages.length - 1;

  const go = useCallback((d: number) => setI((v) => Math.min(last, Math.max(0, v + d))), [last]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [open, go]);

  return (
    <>
      <button type="button" onClick={() => { setI(0); setOpen(true); }} className="mt-3 inline-flex items-center gap-2 rounded-full border border-foreground px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background">
        {label} →
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] flex flex-col bg-black/85" onClick={() => setOpen(false)}>
          <div className="flex items-center justify-between px-5 py-3 text-white" onClick={(e) => e.stopPropagation()}>
            <p className="truncate font-mono text-[11px] uppercase tracking-wider">{title} · {i + 1} / {pages.length}</p>
            <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider">
              <a href={pdf} download className="hover:underline">PDF</a>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="text-lg leading-none">×</button>
            </div>
          </div>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4"
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touch.current == null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} disabled={i === 0} aria-label="Previous page" className="absolute left-2 z-10 rounded-full bg-white/15 px-3 py-2 text-xl text-white disabled:opacity-20 sm:left-6">‹</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={i} src={pages[i]} alt={`${title}, page ${i + 1}`} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full animate-[pageIn_.25s_ease-out] bg-white object-contain shadow-2xl" />
            <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} disabled={i === last} aria-label="Next page" className="absolute right-2 z-10 rounded-full bg-white/15 px-3 py-2 text-xl text-white disabled:opacity-20 sm:right-6">›</button>
          </div>
          <style>{`@keyframes pageIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}`}</style>
        </div>
      )}
    </>
  );
}
