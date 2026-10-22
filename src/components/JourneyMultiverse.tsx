"use client";

import { useState } from "react";

type MethodId = "dt" | "data" | "proto" | "agent";
type Status = "completed" | "current" | "planned";
type ProjectNode = {
  id: string; label: string; t: number; y: number; methods: MethodId[]; status: Status;
  href?: string; note: string; major?: boolean; family?: string[]; uncertain?: boolean;
  labelSide?: "left" | "right" | "above" | "below";
};

const W = 1780;
const H = 900;
// Years are spaced by how much happened in them: quiet early years are compressed, recent years get room.
const X = (t: number) => (t <= 2020 ? 150 + (t - 2017) * 60 : t <= 2024 ? 330 + (t - 2020) * 120 : 810 + (t - 2024) * 200);
const NOW = 2026.8;

const methods: { id: MethodId; name: string; color: string }[] = [
  { id: "dt", name: "Design Thinking", color: "#d96d59" },
  { id: "data", name: "Data-driven Service Design", color: "#4778d2" },
  { id: "proto", name: "Prototyping", color: "#c79a2e" },
  { id: "agent", name: "Agentic Simulation", color: "#147d76" },
];
const color = Object.fromEntries(methods.map((m) => [m.id, m.color])) as Record<MethodId, string>;

const rows = [
  { name: "Public + Education", y: 245, fill: "#edf0ed" },
  { name: "Retail + Consumer", y: 325, fill: "#f2eadc" },
  { name: "Military + HR", y: 405, fill: "#e8eeea" },
  { name: "Healthcare", y: 485, fill: "#eee9e1" },
  { name: "Disability + Accessibility", y: 565, fill: "#e8edf2" },
  { name: "Robotics + HRI", y: 645, fill: "#f0e6e3" },
  { name: "Enterprise", y: 725, fill: "#e8ecec" },
  { name: "Simulation + AI", y: 805, fill: "#e3eeeb" },
];

const projects: ProjectNode[] = [
  { id: "undergrad", label: "Undergraduate Works", t: 2020.2, y: 245, methods: ["dt", "proto"], status: "completed", href: "/project/undergraduate-works", note: "2020–2021 · early service-design practice", labelSide: "left" },
  { id: "public", label: "Public Communication", t: 2021, y: 245, methods: ["dt", "data", "proto"], status: "completed", href: "/project/mcst-public-communication", note: "2021 · MCST participatory communication design" },
  { id: "starfield", label: "Starfield", t: 2021.2, y: 325, methods: ["dt", "data"], status: "completed", href: "/project/starfield-existing-branch", note: "2021 onward · data-driven service design", major: true, family: ["Existing", "New #1", "New #2"] },
  { id: "appliance", label: "Samsung Appliance Research", t: 2022.65, y: 325, methods: ["data", "proto"], status: "completed", href: "/project/samsung-lifelog-minifridge", note: "2022–2024 · research-lab projects", major: true, family: ["Brand Fandom", "Mini-Fridge", "Raemian"] },
  { id: "battlefield", label: "3D Battlefield Map", t: 2022.5, y: 405, methods: ["dt", "proto"], status: "completed", href: "/project/military-3d-battlefield-mapping", note: "2022 · spatial training prototype" },
  { id: "aiex", label: "AIEX", t: 2024.15, y: 245, methods: ["dt", "proto"], status: "completed", note: "2024–2025 · design education and hackathons" },
  { id: "soldier", label: "Soldier Life-Cycle", t: 2024, y: 405, methods: ["dt", "data"], status: "completed", href: "/research/military-life-cycle-pattern", note: "2024 · published Dec. 2024" },
  { id: "nrc", label: "NRC Research · 2024", t: 2024.25, y: 565, methods: ["dt", "data", "proto"], status: "completed", href: "/project/disability-as-market", note: "2024 · rehabilitation/aging research and hackathon", major: true, labelSide: "above" },
  { id: "hospital", label: "Hospital App", t: 2024.55, y: 485, methods: ["dt", "proto"], status: "completed", href: "/project/saihst-hospital-metaverse", note: "2024–2025 · SAIHST" },
  { id: "vip", label: "VIP Robot · 2024", t: 2024.8, y: 645, methods: ["dt", "proto"], status: "completed", href: "/project/vip-concierge-robot", note: "Oct. 2024–Jun. 2025 · originated in 2024" },
  { id: "thesis", label: "Master’s Thesis", t: 2025.45, y: 565, methods: ["dt", "data", "agent"], status: "completed", href: "/research/disability-persona-augmentation", note: "Jun. 2025 · methodological transition station", major: true },
  { id: "dashboard", label: "Demand Dashboard", t: 2025.75, y: 725, methods: ["data", "proto"], status: "completed", href: "/project/samsung-ax-dashboard", note: "2025–2026 · Samsung", labelSide: "left" },
  { id: "bixby", label: "Bixby Assistant", t: 2025.95, y: 725, methods: ["dt", "proto"], status: "completed", href: "/project/samsung-bixby-cooking-assistant", note: "2025–2026 · Samsung" },
  { id: "factory", label: "Factory Training", t: 2025.7, y: 805, methods: ["data", "proto"], status: "current", href: "/research/manufacturing-worker-training-paper", note: "2025–2026 · agentic status not yet verified", uncertain: true },
  { id: "tom", label: "TOM@Penn", t: 2026.2, y: 565, methods: ["dt", "proto"], status: "current", href: "/disability/tom", note: "2026 · method mapping remains provisional", uncertain: true, labelSide: "below" },
  { id: "greenhouse", label: "Greenhouse", t: 2026.55, y: 565, methods: ["dt", "data", "proto"], status: "current", href: "/greenhouse", note: "2026 · participatory spatial redesign", labelSide: "above" },
  { id: "idd", label: "IDD Agent Testbed", t: 2026.5, y: 805, methods: ["data", "proto", "agent"], status: "current", href: "/research/idd-agent-simulation", note: "2026 · active agentic-simulation research", major: true },
  { id: "vineland", label: "Vineland Mapping Paper", t: 2027.2, y: 535, methods: ["data"], status: "planned", href: "/research/developmental-disability-paper-1-ijhci", note: "Planned" },
  { id: "cluster", label: "Cluster Validation Paper", t: 2027.55, y: 575, methods: ["data"], status: "planned", href: "/research/developmental-disability-paper-2-ridd", note: "Planned" },
  { id: "inpatient", label: "Inpatient Persona Study", t: 2027.2, y: 485, methods: ["dt", "data"], status: "planned", href: "/research/hospital-inpatient-persona", note: "Planned" },
  { id: "physical", label: "Physical Disability 3D Sim", t: 2027.35, y: 620, methods: ["data", "proto", "agent"], status: "planned", href: "/research/physical-disability-3d-sim", note: "Planned" },
  { id: "assistive", label: "Assistive-Tech Matching", t: 2028.05, y: 665, methods: ["data", "proto", "agent"], status: "planned", href: "/research/assistive-device-mapping", note: "Planned" },
  { id: "milhr", label: "Military HR Simulation", t: 2027.65, y: 405, methods: ["data", "agent"], status: "planned", href: "/research/military-hr-simulation", note: "Planned" },
  { id: "wargame", label: "Wargame Simulation", t: 2028.05, y: 445, methods: ["dt", "data", "agent"], status: "planned", href: "/research/wargame-simulation", note: "Planned" },
  { id: "consumer", label: "Consumer Experience Simulation", t: 2028.15, y: 805, methods: ["data", "agent"], status: "planned", href: "/research/consumer-experience-simulation", note: "Planned", labelSide: "above" },
];

const byId = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<string, ProjectNode>;
const routeIds: Record<MethodId, string[]> = {
  dt: ["public", "starfield", "battlefield", "soldier", "nrc", "hospital", "vip", "thesis", "bixby", "tom", "greenhouse"],
  data: ["starfield", "appliance", "soldier", "nrc", "thesis", "dashboard", "idd"],
  proto: ["undergrad", "appliance", "battlefield", "hospital", "vip", "dashboard", "bixby", "tom", "greenhouse", "idd"],
  agent: ["thesis", "idd"],
};
const futureRoutes: Record<MethodId, string[][]> = {
  dt: [["greenhouse", "inpatient"], ["idd", "wargame"]],
  data: [["idd", "vineland"], ["idd", "cluster"], ["idd", "physical"], ["idd", "milhr"], ["idd", "consumer"]],
  proto: [["greenhouse", "physical", "assistive"]],
  agent: [["idd", "physical", "assistive"], ["idd", "milhr", "wargame"], ["idd", "consumer"]],
};

function pathFor(ids: string[]) {
  const points = ids.map((id) => byId[id]);
  if (!points.length) return "";
  return points.slice(1).reduce((d, p, i) => {
    const prev = points[i];
    const mid = (X(prev.t) + X(p.t)) / 2;
    return `${d} C ${mid} ${prev.y}, ${mid} ${p.y}, ${X(p.t)} ${p.y}`;
  }, `M ${X(points[0].t)} ${points[0].y}`);
}

function labelPosition(node: ProjectNode) {
  if (node.labelSide === "left") return { x: -14, y: 4, anchor: "end" as const };
  if (node.labelSide === "above") return { x: 0, y: -18, anchor: "middle" as const };
  if (node.labelSide === "below") return { x: 0, y: 28, anchor: "middle" as const };
  return { x: 14, y: 4, anchor: "start" as const };
}

function Project({ node, active }: { node: ProjectNode; active: MethodId | null }) {
  const p = labelPosition(node);
  const dimmed = active && !node.methods.includes(active);
  const ringColors = node.methods.map((m) => color[m]);
  const body = <g className="transition-opacity" opacity={dimmed ? 0.14 : 1}>
    <title>{`${node.label} — ${node.note}`}</title>
    {node.status === "current" && <circle r={node.major ? 17 : 14} fill="none" className="stroke-foreground" strokeWidth="1.7" />}
    <circle r={node.major ? 12 : 8} className="fill-background" stroke={ringColors[0]} strokeWidth={node.major ? 4 : 2.7} strokeDasharray={node.status === "planned" ? "5 4" : undefined} />
    {ringColors.slice(1).map((c, i) => <circle key={`${c}-${i}`} r={node.major ? 8 - i * 3 : Math.max(2, 4 - i)} fill="none" stroke={c} strokeWidth="2.2" />)}
    <text x={p.x} y={p.y} textAnchor={p.anchor} className="fill-foreground" fontSize={node.major ? 15 : 12} fontWeight={node.major ? 700 : 500} fontFamily={node.major ? "var(--font-serif, Georgia, serif)" : "var(--font-sans, sans-serif)"}>{node.label}{node.uncertain ? " ?" : ""}</text>
    {node.family && <text x={p.x} y={p.y + 17} textAnchor={p.anchor} className="fill-muted" fontSize="9.5" fontFamily="var(--font-sans, sans-serif)">{node.family.join(" · ")}</text>}
  </g>;
  return <g transform={`translate(${X(node.t)} ${node.y})`}>{node.href ? <a href={node.href}>{body}</a> : body}</g>;
}

export default function JourneyMultiverse() {
  const [active, setActive] = useState<MethodId | null>(null);
  return <section aria-label="Journey map" className="mt-10">
    <div className="mb-6 flex flex-wrap gap-x-6 gap-y-3">
      {methods.map((m) => <button key={m.id} onMouseEnter={() => setActive(m.id)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(m.id)} onBlur={() => setActive(null)} className="flex items-center gap-2 text-xs text-foreground/80 transition-opacity hover:opacity-70"><span className="h-[3px] w-8 rounded-full" style={{ backgroundColor: m.color }} />{m.name}</button>)}
    </div>
    <div className="-mx-6 overflow-x-auto px-6 pb-4">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto min-w-[1320px] w-full" role="img" aria-label="Career context above domain fields, with methodology routes linking completed, current and planned projects from 2017 onward.">
        {rows.map((row) => <g key={row.name}><rect x="0" y={row.y - 38} width={W} height="76" fill={row.fill} opacity=".52" /><text x="16" y={row.y + 5} className="fill-muted" fontSize="17" fontStyle="italic" fontFamily="var(--font-serif, Georgia, serif)">{row.name}</text></g>)}
        {Array.from({ length: 12 }, (_, i) => 2017 + i).map((year) => <g key={year}><line x1={X(year)} y1="80" x2={X(year)} y2="850" className="stroke-foreground/10" strokeDasharray="2 6"/><text x={X(year)} y="64" textAnchor="middle" className="fill-muted" fontSize="11" fontFamily="var(--font-mono, monospace)">{year}</text></g>)}
        <text x="16" y="126" className="fill-muted" fontSize="17" fontStyle="italic" fontFamily="var(--font-serif, Georgia, serif)">Career context</text>
        <line x1={X(2017)} y1="140" x2={X(2028.45)} y2="140" className="stroke-foreground" strokeWidth="2"/><path d={`M ${X(2028.45)} 140 l -10 -6 m 10 6 l -10 6`} fill="none" className="stroke-foreground" strokeWidth="2"/>
        {([[2017, "Business × Data"], [2020, "GRU"], [2021.1, "SDI Lab"], [2022, "Army + Master’s"], [2025.55, "Samsung · Jul 2025"], [2026.55, "UPenn"]] as [number, string][]).map(([t, label], i) => <g key={label}><circle cx={X(t)} cy="140" r="4.5" className="fill-foreground"/><text x={X(t)} y={i === 2 ? 162 : 125} textAnchor={i === 0 ? "start" : "middle"} className="fill-foreground" fontSize="12" fontFamily="var(--font-serif, Georgia, serif)">{label}</text></g>)}
        <line x1={X(NOW)} y1="48" x2={X(NOW)} y2="850" className="stroke-accent" strokeWidth="1.3" strokeDasharray="4 4"/><text x={X(NOW) + 8} y="44" className="fill-accent" fontSize="12" fontWeight="700" fontFamily="var(--font-mono, monospace)">NOW</text>
        {methods.map((m) => <path key={m.id} d={pathFor(routeIds[m.id])} fill="none" stroke={m.color} strokeWidth={active === m.id ? 5 : 3} strokeLinecap="round" opacity={active && active !== m.id ? .12 : 1} className="transition-all"/>)}
        {methods.flatMap((m) => futureRoutes[m.id].map((ids, i) => <path key={`${m.id}-${i}`} d={pathFor(ids)} fill="none" stroke={m.color} strokeWidth={active === m.id ? 4 : 2.5} strokeLinecap="round" strokeDasharray="6 7" opacity={active && active !== m.id ? .12 : 1} className="transition-all"/>))}
        {projects.map((node) => <Project key={node.id} node={node} active={active}/>)}
      </svg>
    </div>
    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 text-[11px] text-muted"><span className="font-serif font-semibold text-foreground">Status</span><span>● Completed</span><span>◎ Current</span><span>○·· Planned</span><span className="ml-auto italic">Hover a method to trace it. Select a project to open its page.</span></div>
  </section>;
}
