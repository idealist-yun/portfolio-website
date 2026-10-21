import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Toy — Ian Lee" };

const toys = [
  {
    title: "Pendleton Revolution",
    kind: "Fan game",
    status: "In development",
    body: "A fan game based on a Korean web novel. A top-down pixel adventure that switches to 3D action, with the academy grounds, hallways, dorm and prison built as playable scenes.",
    tools: "Godot 4 · GDScript",
  },
  {
    title: "TradingAgents Lite",
    kind: "Research agent",
    status: "Working prototype",
    body: "A research-first stock analysis agent inspired by TauricResearch's TradingAgents. It is deliberately not an auto-ordering bot: it produces auditable BUY / HOLD / SELL research decisions that a person reads and judges.",
    tools: "LLM agents",
  },
  {
    title: "dots.mag",
    kind: "Magazine",
    status: "In production",
    body: "A strategic-design magazine made with a student crew I lead. Built from the first cohort's projects, with a sleek but kitschy tone, and planned as a properly published issue with an ISBN.",
    tools: "Editorial · Design",
  },
];

export default function ToyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader eyebrow="Toy" title="Things I make for fun." lede="Small projects with no client and no deadline: games, a magazine, and whatever I got curious about." />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {toys.map((t) => (
          <li key={t.title} className="flex flex-col rounded-lg border border-border p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.kind} · {t.status}</p>
            <h2 className="mt-3 font-serif text-2xl text-foreground">{t.title}</h2>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{t.body}</p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">{t.tools}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
