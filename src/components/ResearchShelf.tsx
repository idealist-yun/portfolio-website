import { research, type ResearchItem, type ResearchStatus } from "@/data/research";
import { placement } from "@/data/researchMap";

// A small wall-mounted shelf. Spine color follows the domain; each book opens its page in a new tab.
const domainColor: Record<string, string> = {
  "Disability & Accessibility": "#34508f",
  "Military & HR": "#3d6a49",
  "Industrial Engineering": "#8a5a2b",
  Healthcare: "#8a3a4a",
  "Consumer Experience": "#9c7a1d",
  "Public Communication": "#2f7f96",
};
const groups: { status: ResearchStatus; label: string }[] = [
  { status: "Published", label: "Published" },
  { status: "In Progress", label: "In progress" },
  { status: "Planned", label: "Planned" },
];
const heights = [128, 116, 136, 120, 132, 112, 138, 124, 118];
const widths = [28, 24, 30, 26, 29, 24, 31, 27, 25];

function Book({ item, i }: { item: ResearchItem; i: number }) {
  const name = placement[item.slug]?.short ?? item.title;
  const color = domainColor[item.topics[0]] ?? "#444";
  const planned = item.status === "Planned";
  const ink = planned ? color : "#f3ead2";
  const h = heights[i % heights.length];
  const w = widths[(i * 2 + 1) % widths.length];
  const href = item.href ?? `/research/${item.slug}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} (${item.status}), opens in a new tab`}
      className="group relative shrink-0 rounded-t-[2px] transition-transform duration-200 ease-out hover:-translate-y-2 focus-visible:-translate-y-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      style={{
        width: w,
        height: h,
        background: planned ? "#e6dfcd" : color,
        boxShadow: planned
          ? `inset 0 0 0 1.2px ${color}77, inset -3px 0 4px rgba(0,0,0,.07)`
          : "inset -4px 0 6px rgba(0,0,0,.28), inset 2px 0 3px rgba(255,255,255,.14)",
      }}
    >
      <span className="absolute inset-x-1.5 top-2 block h-[2px]" style={{ background: ink, opacity: 0.55 }} />
      <span
        className="absolute inset-x-0 top-5 flex justify-center overflow-hidden font-serif text-[11.5px] leading-none [text-orientation:mixed] [writing-mode:vertical-rl]"
        style={{ color: ink, height: h - 30, whiteSpace: "nowrap" }}
      >
        {name}
      </span>
      {item.status === "In Progress" && <span className="absolute -bottom-2 right-1.5 h-5 w-1.5 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]" aria-hidden />}
      <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-max max-w-[220px] -translate-x-1/2 rounded-sm bg-foreground px-2 py-1 text-[11px] leading-tight text-background shadow group-hover:block group-focus-visible:block">
        {item.title.length > 70 ? `${placement[item.slug]?.short ?? item.title}` : item.title}
      </span>
    </a>
  );
}

export default function ResearchShelf() {
  return (
    <div className="w-fit max-w-full">
      <div className="pt-1">
        <div className="flex w-fit items-end gap-4 px-1">
          {groups.map((g, gi) => {
            const items = research.filter((r) => r.status === g.status);
            if (items.length === 0) return null;
            const offset = gi === 0 ? 0 : gi === 1 ? 3 : 5;
            return (
              <div key={g.status} className="flex items-end gap-[3px]" role="group" aria-label={g.label}>
                {items.map((r, i) => <Book key={r.slug} item={r} i={i + offset} />)}
              </div>
            );
          })}
        </div>
      </div>
      {/* the board and its brackets, fixed to the wall */}
      <div className="relative">
        <div className="h-[9px] rounded-[2px] bg-[#8a6038] shadow-[0_8px_10px_-4px_rgba(0,0,0,0.35),inset_0_1.5px_0_rgba(255,255,255,0.16)]" />
        <span aria-hidden className="absolute left-8 top-[9px] h-3 w-3 bg-[#6e4b2a] [clip-path:polygon(0_0,100%_0,0_100%)]" />
        <span aria-hidden className="absolute right-8 top-[9px] h-3 w-3 bg-[#6e4b2a] [clip-path:polygon(0_0,100%_0,100%_100%)]" />
      </div>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted">
        {groups.map((g) => `${research.filter((r) => r.status === g.status).length} ${g.label.toLowerCase()}`).join(" · ")}
      </p>
    </div>
  );
}
