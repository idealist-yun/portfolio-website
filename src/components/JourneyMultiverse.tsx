"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { journeyMapMarkup } from "./journeyMapMarkup";

const methods = [
  { id: "dt", name: "Design Thinking", color: "#df6a56" },
  { id: "data", name: "Data-driven Service Design", color: "#3c72d8" },
  { id: "proto", name: "Prototyping", color: "#c89729" },
  { id: "agent", name: "Agentic Simulation", color: "#0b827a" },
];

const css = `
.jm{--paper:var(--color-background,#f2efe6);--ink:var(--color-foreground,#171714);--dt:#df6a56;--data:#3c72d8;--proto:#c89729;--agent:#0b827a}
.jm svg .year{font:11px var(--font-mono,monospace);fill:#6d6961}
.jm svg .career{font:13px var(--font-serif,Georgia,serif);fill:var(--ink)}
.jm svg .domain{font:italic 17px var(--font-serif,Georgia,serif);fill:#5f5b54}
.jm svg .label{font:12px var(--font-sans,Arial,sans-serif);fill:var(--ink)}
.jm svg .label.major{font:700 15px var(--font-serif,Georgia,serif)}
.jm svg .micro{font:10px var(--font-sans,Arial,sans-serif);fill:#59564f}
.jm svg .route{fill:none;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;transition:opacity .2s}
.jm svg .route.future{stroke-dasharray:7 7}
.jm svg .route.pre{stroke-dasharray:3 7;stroke-width:2}
.jm svg .node{cursor:pointer}
.jm svg .node circle{fill:var(--paper);stroke-width:3}
.jm svg .node .halo{fill:var(--paper);stroke:#222;stroke-width:1.4}
.jm svg .node:hover circle{stroke-width:5}
.jm svg .node.future circle{stroke-dasharray:5 4}
.jm svg .node.current .outer{fill:none;stroke:#222;stroke-width:2}
.jm svg .guide{stroke:#cfc9bc;stroke-width:1;stroke-dasharray:2 5}
.jm svg .row{opacity:.55}
.jm svg .now{stroke:#c64e3f;stroke-width:1.4;stroke-dasharray:4 4}
.jm svg .family-spoke{stroke:#77736a;stroke-width:1.1}
.jm svg .badge{fill:#eee9de;stroke:#8c877c;stroke-width:1}
.jm svg .filter-dim{opacity:.12!important}
.jm svg .node{transition:opacity .2s}
.jm-compact svg .label:not(.major),.jm-compact svg .micro{display:none}
.jm-compact svg .year{font-size:15px}
.jm-compact svg .career{font-size:17px}
.jm-compact svg .domain{font-size:22px}
`;

export default function JourneyMultiverse({ hero, embedded = false }: { hero?: ReactNode; embedded?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tip, setTip] = useState<{ x: number; y: number; title: string; meta: string; methods: string } | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const nodes = Array.from(svg.querySelectorAll<SVGGElement>(".node"));
    const onEnter = (e: Event) => {
      const n = e.currentTarget as SVGGElement;
      setTip({ x: 0, y: 0, title: n.dataset.title ?? "", meta: n.dataset.meta ?? "", methods: (n.dataset.methods ?? "").toUpperCase().replaceAll(" ", " · ") });
    };
    const onMove = (e: Event) => {
      const m = e as MouseEvent;
      setTip((t) => (t ? { ...t, x: m.clientX + 14, y: m.clientY + 14 } : t));
    };
    const onLeave = () => setTip(null);
    const onClick = (e: Event) => {
      const href = (e.currentTarget as SVGGElement).dataset.href;
      if (href) window.location.href = href;
    };
    nodes.forEach((n) => {
      n.addEventListener("mouseenter", onEnter);
      n.addEventListener("mousemove", onMove);
      n.addEventListener("mouseleave", onLeave);
      n.addEventListener("click", onClick);
    });
    return () => nodes.forEach((n) => {
      n.removeEventListener("mouseenter", onEnter);
      n.removeEventListener("mousemove", onMove);
      n.removeEventListener("mouseleave", onLeave);
      n.removeEventListener("click", onClick);
    });
  }, []);

  const trace = (id: string | null) => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.querySelectorAll<SVGElement>(".route").forEach((r) => r.classList.toggle("filter-dim", !!id && r.dataset.route !== id));
    svg.querySelectorAll<SVGElement>(".node").forEach((n) => n.classList.toggle("filter-dim", !!id && !(n.dataset.methods ?? "").split(" ").includes(id)));
  };

  if (embedded) {
    // The map inside the home frame: legend on top, the map scrolls inside the frame.
    return (
      <section className="jm jm-compact w-full" aria-label="Journey map" style={{ ["--paper" as string]: "#f6f9fd" }}>
        <style>{css}</style>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 px-3 pb-1 pt-2 text-[9.5px]">
          {methods.map((m) => (
            <button key={m.id} type="button" onMouseEnter={() => trace(m.id)} onMouseLeave={() => trace(null)} className="flex items-center gap-1.5 whitespace-nowrap text-foreground/85">
              <i className="inline-block h-[3px] w-3.5 rounded-full" style={{ background: m.color }} />
              {m.name}
            </button>
          ))}
          <a href="/journey" className="ml-auto whitespace-nowrap text-accent underline underline-offset-2">Open full page ↗</a>
        </div>
        <svg ref={svgRef} viewBox="0 0 1800 920" role="img" aria-label="Journey map across domains and methods, from 2020 to planned work beyond 2027" className="block h-auto w-full px-1" dangerouslySetInnerHTML={{ __html: journeyMapMarkup }} />
        {tip && (
          <div className="pointer-events-none fixed z-50 max-w-[290px] border border-border bg-background px-3.5 py-3 text-xs leading-snug shadow-lg" style={{ left: tip.x, top: tip.y }}>
            <b className="mb-1 block font-serif text-[15px]">{tip.title}</b>
            <em className="not-italic text-muted">{tip.meta}</em>
            <br />
            {tip.methods}
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="jm" aria-label="Journey map">
      <style>{css}</style>
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6">
        <div className="min-w-[min(100%,32rem)] flex-1">{hero}</div>
        <div className="flex max-w-[520px] flex-wrap justify-end gap-x-5 gap-y-2 pt-10">
          {methods.map((m) => (
            <button key={m.id} type="button" onMouseEnter={() => trace(m.id)} onMouseLeave={() => trace(null)} onFocus={() => trace(m.id)} onBlur={() => trace(null)} className="flex items-center gap-2 whitespace-nowrap text-xs text-foreground/85">
              <i className="inline-block h-1 w-7 rounded-full" style={{ background: m.color }} />
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div className="-mx-6 mt-7 overflow-x-auto border-y border-border px-6 py-3">
        <svg ref={svgRef} viewBox="0 0 1800 920" role="img" aria-label="Journey map across domains and methods, from 2020 to planned work beyond 2027" className="block h-auto w-full min-w-[1420px]" dangerouslySetInnerHTML={{ __html: journeyMapMarkup }} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-muted">
        <strong className="font-serif text-foreground">Status</strong>
        <span><i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-foreground bg-foreground align-middle" />Completed</span>
        <span><i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-foreground align-middle shadow-[0_0_0_3px_var(--color-background),0_0_0_4.5px_#222]" />Current</span>
        <span><i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-dashed border-foreground align-middle" />Planned</span>
        <span className="ml-auto italic">Hover a method or project to trace it. Select a project to open its page.</span>
      </div>

      {tip && (
        <div className="pointer-events-none fixed z-50 max-w-[290px] border border-border bg-background px-3.5 py-3 text-xs leading-snug shadow-lg" style={{ left: tip.x, top: tip.y }}>
          <b className="mb-1 block font-serif text-[15px]">{tip.title}</b>
          <em className="not-italic text-muted">{tip.meta}</em>
          <br />
          {tip.methods}
        </div>
      )}
    </section>
  );
}
