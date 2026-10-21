"use client";

import { useState } from "react";

type Node = { t: number; label: string; href?: string; pos: "up" | "down" };
type Branch = {
  id: string;
  name: string;
  color: string;
  y: number;
  start: number;
  end?: number; // omitted = still running
  nodes: Node[];
};

const X = (t: number) => 80 + (t - 2017) * 142;
const TRUNK_Y = 380;
const NOW = 2026.8;

const branches: Branch[] = [
  {
    id: "disability", name: "Disability", color: "#4c7df0", y: 120, start: 2023.0,
    nodes: [
      { t: 2023.3, label: "Rehab center research", href: "/project/disability-as-market", pos: "down" },
      { t: 2024.6, label: "Hospital inpatient app", href: "/project/saihst-hospital-metaverse", pos: "up" },
      { t: 2025.5, label: "Graduate thesis", href: "/research/disability-persona-augmentation", pos: "down" },
      { t: 2026.15, label: "TOM@Penn", href: "/disability/tom", pos: "up" },
      { t: 2026.6, label: "Greenhouse", href: "/greenhouse", pos: "down" },
    ],
  },
  {
    id: "simulation", name: "Simulation and AI", color: "#14b8a6", y: 235, start: 2022.2,
    nodes: [
      { t: 2022.8, label: "Wargame simulation", href: "/project/wargame-simulation-project", pos: "up" },
      { t: 2025.3, label: "Factory digital twin", href: "/project/manufacturing-worker-training-ai", pos: "down" },
      { t: 2025.95, label: "IDD agent testbed", href: "/research/idd-agent-simulation", pos: "up" },
    ],
  },
  {
    id: "consumer", name: "Retail and consumer", color: "#f5b301", y: 510, start: 2021.0,
    nodes: [
      { t: 2021.7, label: "Starfield", href: "/project/starfield-existing-branch", pos: "up" },
      { t: 2022.9, label: "Samsung appliances", href: "/project/samsung-lifelog-minifridge", pos: "up" },
      { t: 2023.95, label: "Raemian metaverse", href: "/project/samsung-raemian-metaverse", pos: "down" },
      { t: 2025.6, label: "Demand dashboard", href: "/project/samsung-ax-dashboard", pos: "up" },
      { t: 2026.2, label: "Bixby assistant", href: "/project/samsung-bixby-cooking-assistant", pos: "down" },
    ],
  },
  {
    id: "robotics", name: "Robotics", color: "#ff6b4a", y: 595, start: 2024.7, end: 2025.55,
    nodes: [{ t: 2025.1, label: "Concierge robot", href: "/project/vip-concierge-robot", pos: "down" }],
  },
  {
    id: "military", name: "Military", color: "#4caf6a", y: 675, start: 2022.2, end: 2024.5,
    nodes: [
      { t: 2022.7, label: "Army, 60+ people", pos: "up" },
      { t: 2023.2, label: "3D battlefield map", href: "/project/military-3d-battlefield-mapping", pos: "down" },
      { t: 2024.0, label: "Soldier HR data", href: "/project/military-hr-big-data", pos: "up" },
    ],
  },
  {
    id: "alumni", name: "Alumni", color: "#9a8f7a", y: 745, start: 2022.75,
    nodes: [{ t: 2023.75, label: "ROTC 60th president", href: "/project/veterans-reintegration", pos: "up" }],
  },
];

const trunkNodes: { t: number; label: string; pos: "up" | "down"; ring?: boolean }[] = [
  { t: 2017.0, label: "Business × Data Science", pos: "up" },
  { t: 2020.0, label: "GRU, president", pos: "up", ring: true },
  { t: 2021.1, label: "SDI Lab", pos: "down" },
  { t: 2022.7, label: "Master of Service Design", pos: "up" },
  { t: 2025.55, label: "Samsung", pos: "up" },
  { t: 2026.7, label: "UPenn M:IPD", pos: "down" },
];

function branchPath(b: Branch) {
  const x0 = X(b.start);
  const x1 = x0 + 150;
  const endX = b.end != null ? X(b.end) : X(2027.5);
  return `M${x0} ${TRUNK_Y} C${x0 + 80} ${TRUNK_Y} ${x0 + 70} ${b.y} ${x1} ${b.y} L${endX} ${b.y}`;
}

export default function JourneyMultiverse() {
  const [active, setActive] = useState<string | null>(null);
  const dim = (id: string) => (active && active !== id ? 0.18 : 1);

  return (
    <div className="-mx-6 overflow-x-auto px-6 pb-4">
      <svg viewBox="0 0 1640 800" className="h-auto min-w-[900px] w-full" role="img" aria-label="Journey as a branching timeline: one main line from 2017 splits into disability, simulation, retail, robotics, military and alumni branches.">
        {/* years */}
        {Array.from({ length: 11 }, (_, i) => 2017 + i).map((y) => (
          <g key={y}>
            <line x1={X(y)} y1="40" x2={X(y)} y2="770" className="stroke-foreground/10" strokeDasharray="2 6" />
            <text x={X(y)} y="26" textAnchor="middle" className="fill-muted" fontSize="14" fontFamily="var(--font-mono, monospace)">{y}</text>
          </g>
        ))}
        {/* now */}
        <line x1={X(NOW)} y1="40" x2={X(NOW)} y2="770" className="stroke-accent" strokeWidth="1.5" strokeDasharray="5 5" />
        <text x={X(NOW) + 8} y="56" className="fill-accent" fontSize="13" fontFamily="var(--font-mono, monospace)" letterSpacing="1.5">NOW</text>

        {/* branches */}
        {branches.map((b) => (
          <g key={b.id} opacity={dim(b.id)} onMouseEnter={() => setActive(b.id)} onMouseLeave={() => setActive(null)} style={{ transition: "opacity .2s" }}>
            <path d={branchPath(b)} fill="none" stroke={b.color} strokeWidth="2.5" strokeLinecap="round" />
            {b.end != null && <line x1={X(b.end)} y1={b.y - 8} x2={X(b.end)} y2={b.y + 8} stroke={b.color} strokeWidth="2.5" strokeLinecap="round" />}
            {b.end == null && <path d={`M${X(2027.5) - 10} ${b.y - 7} L${X(2027.5)} ${b.y} L${X(2027.5) - 10} ${b.y + 7}`} fill="none" stroke={b.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
            {b.nodes.map((n) => {
              const tx = X(n.t);
              const ty = n.pos === "up" ? b.y - 17 : b.y + 31;
              const dot = <circle cx={tx} cy={b.y} r="6" fill="var(--color-background, #fbf8f1)" stroke={b.color} strokeWidth="2.5" />;
              const text = (
                <text x={tx} y={ty} textAnchor="middle" className="fill-foreground" fontSize="17" fontFamily="var(--font-sans, sans-serif)">{n.label}</text>
              );
              return n.href ? (
                <a key={n.label} href={n.href} className="cursor-pointer">{dot}<g className="hover:opacity-70">{text}</g></a>
              ) : (
                <g key={n.label}>{dot}{text}</g>
              );
            })}
            <line x1="30" y1={b.y} x2={X(b.start) + 150} y2={b.y} stroke={b.color} strokeWidth="1" strokeDasharray="2 7" opacity="0.6" />
            <text x="30" y={b.y - 12} fontSize="24" fontStyle="italic" fontFamily="var(--font-serif, Georgia, serif)" fill={b.color}>{b.name}</text>
          </g>
        ))}

        {/* main line */}
        <path d={`M${X(2017)} ${TRUNK_Y} L${X(NOW)} ${TRUNK_Y}`} fill="none" className="stroke-foreground" strokeWidth="5" strokeLinecap="round" />
        <path d={`M${X(NOW)} ${TRUNK_Y} L${X(2027.5)} ${TRUNK_Y}`} fill="none" className="stroke-foreground/40" strokeWidth="3" strokeDasharray="3 8" strokeLinecap="round" />
        {trunkNodes.map((n) => {
          const tx = X(n.t);
          return (
            <g key={n.label}>
              <circle cx={tx} cy={TRUNK_Y} r={n.ring ? 9 : 7} className={n.ring ? "fill-background stroke-accent" : "fill-foreground"} strokeWidth="3" />
              <text x={n.t === 2017.0 ? tx - 8 : tx} y={n.pos === "up" ? TRUNK_Y - 22 : TRUNK_Y + 36} textAnchor={n.t === 2017.0 ? "start" : "middle"} className="fill-foreground" fontSize="18" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">{n.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
