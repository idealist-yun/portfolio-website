import Link from "next/link";
import { research, type ResearchStatus } from "@/data/research";

type Stage = "design" | "data" | "ai" | "sim";

const stages: { id: Stage; name: string; does: string }[] = [
  { id: "design", name: "Design thinking", does: "Meet the people" },
  { id: "data", name: "Data", does: "Find the patterns" },
  { id: "ai", name: "AI", does: "Build agents from them" },
  { id: "sim", name: "Simulation", does: "Test the service" },
];

const domains = [
  "Disability & Accessibility",
  "Military & HR",
  "Industrial Engineering",
  "Healthcare",
  "Consumer Experience",
] as const;

// Where each piece of research sits on the method path, and its short name.
const placement: Record<string, { stage: Stage; short: string }> = {
  "disability-persona-augmentation": { stage: "data", short: "Graduate thesis" },
  "military-life-cycle-pattern": { stage: "data", short: "Soldier life-cycle patterns" },
  "idd-agent-simulation": { stage: "ai", short: "IDD agent testbed" },
  "manufacturing-worker-training-paper": { stage: "sim", short: "Factory worker training" },
  "developmental-disability-paper-1-ijhci": { stage: "data", short: "Vineland to scenarios" },
  "developmental-disability-paper-2-ridd": { stage: "data", short: "Amplification and clustering" },
  "physical-disability-3d-sim": { stage: "ai", short: "Physical disability agents" },
  "assistive-device-mapping": { stage: "sim", short: "Assistive device matching" },
  "military-hr-simulation": { stage: "sim", short: "Military HR simulation" },
  "wargame-simulation": { stage: "sim", short: "Wargame simulation" },
  "hospital-inpatient-persona": { stage: "design", short: "Long-stay inpatient personas" },
  "consumer-experience-simulation": { stage: "sim", short: "Consumer experience" },
};

const statusStyle: Record<ResearchStatus, string> = {
  Published: "bg-foreground text-background border-foreground",
  "In Progress": "bg-accent/10 text-accent border-accent",
  Planned: "border-dashed border-foreground/35 text-foreground/70",
};

function Chip({ slug }: { slug: string }) {
  const item = research.find((r) => r.slug === slug)!;
  const p = placement[slug];
  return (
    <Link
      href={`/research/${slug}`}
      title={item.title}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] leading-tight transition-opacity hover:opacity-70 ${statusStyle[item.status]}`}
    >
      {item.status === "In Progress" && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />}
      {p.short}
    </Link>
  );
}

function cellItems(domain: string, stage: Stage) {
  return research
    .filter((r) => r.topics.includes(domain as never) && placement[r.slug]?.stage === stage)
    .map((r) => r.slug);
}

function Legend() {
  const items: { s: ResearchStatus; label: string }[] = [
    { s: "Published", label: "Published" },
    { s: "In Progress", label: "In progress" },
    { s: "Planned", label: "Planned" },
  ];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-muted">
      {items.map((i) => (
        <li key={i.s} className="flex items-center gap-2">
          <span className={`inline-block h-3.5 w-7 rounded-full border ${statusStyle[i.s]}`} />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

export default function ResearchMatrix() {
  return (
    <section aria-label="Research by domain and method">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Domain × method</p>
        <Legend />
      </div>

      {/* wide screens: a grid, domains down the side, method stages across the top */}
      <div className="hidden overflow-hidden rounded-xl border border-border lg:block">
        <div className="grid grid-cols-[12rem_repeat(4,minmax(0,1fr))] bg-foreground/[0.04]">
          <div />
          {stages.map((s, i) => (
            <div key={s.id} className="relative border-l border-border px-4 py-4">
              <p className="font-serif text-[19px] leading-tight text-foreground">{s.name}</p>
              <p className="mt-1 text-[12px] text-muted">{s.does}</p>
              {i < stages.length - 1 && <span className="absolute -right-2 top-5 z-10 flex h-4 w-4 items-center justify-center rounded-full border border-border bg-background text-[10px] text-muted" aria-hidden>→</span>}
            </div>
          ))}
        </div>
        {domains.map((d) => {
          const count = research.filter((r) => r.topics.includes(d as never)).length;
          return (
            <div key={d} className="grid grid-cols-[12rem_repeat(4,minmax(0,1fr))] border-t border-border">
              <div className="px-4 py-5">
                <p className="font-serif text-[18px] leading-snug text-foreground">{d}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{count} {count === 1 ? "study" : "studies"}</p>
              </div>
              {stages.map((s) => {
                const slugs = cellItems(d, s.id);
                return (
                  <div key={s.id} className="flex flex-wrap content-start gap-2 border-l border-border px-4 py-5">
                    {slugs.length === 0 ? <span className="text-muted/50" aria-label="No research yet">·</span> : slugs.map((slug) => <Chip key={slug} slug={slug} />)}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* narrow screens: one block per domain, stages listed inside */}
      <div className="space-y-4 lg:hidden">
        {domains.map((d) => (
          <div key={d} className="rounded-xl border border-border p-4">
            <p className="font-serif text-[19px] text-foreground">{d}</p>
            <div className="mt-3 space-y-3">
              {stages.map((s) => {
                const slugs = cellItems(d, s.id);
                if (slugs.length === 0) return null;
                return (
                  <div key={s.id}>
                    <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">{s.name}</p>
                    <div className="flex flex-wrap gap-2">{slugs.map((slug) => <Chip key={slug} slug={slug} />)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
