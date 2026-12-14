"use client";

import { useEffect, useState } from "react";
import GreenhouseSceneTreehouse, { type TreehouseVariant } from "@/components/GreenhouseSceneTreehouse";

const OPTIONS: { id: TreehouseVariant; label: string; budget: string; items: string }[] = [
  { id: "low", label: "Low", budget: "up to $500", items: "Three wood folding walls, standing fan, three floor lamps, whiteboard wallpaper, frosted film, a new lift-top coffee table, a small round table beside each Hideout and Nest seat, one new armchair bean bag; current couches, tables, red chairs and papasan chairs" },
  { id: "medium", label: "Medium", budget: "$1,000", items: "Kraft paper accordion walls, raised metal planter, 8 x 10 ft area rug, standing fan, two floor lamps, two sheets of whiteboard wallpaper, frosted film, a new lift-top coffee table, a small round table beside each Hideout and Nest seat, two new armchair bean bags; current couches, tables, eight red chairs and papasan chairs" },
  { id: "high", label: "High", budget: "no set limit", items: "One continuous, gently curved sofa with beige cushions, three small tall round tables, a wider dark-wood bar table on the Den wall, a long fin wall of varying height around the Clubhouse, a slatted display divider between the Hideout and the Den, a long concrete planter, live-edge wall shelves, fairy lights across the Clubhouse and around the glass room, a wooden tree in the Hideout corner, frosted film, two new armchair bean bags with side tables, two matching olive armchairs with side tables in the Nest, wood floor, a large beige area rug, a plain olive rug in the Hideout, overhead AC control" },
];

// publicPage: the Greenhouse page shows the names and budgets only, without the item lists or the furniture editor
export default function GreenhouseOptions({ publicPage = false }: { publicPage?: boolean }) {
  const [v, setV] = useState<TreehouseVariant>("high");
  // the chosen version stays in the address (?v=low), so a link opens the same one
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("v");
    if (q !== "low" && q !== "medium" && q !== "high") return;
    const t = window.setTimeout(() => setV(q), 0);
    return () => window.clearTimeout(t);
  }, []);
  const pick = (id: TreehouseVariant) => {
    setV(id);
    const u = new URL(window.location.href);
    u.searchParams.set("v", id);
    window.history.replaceState(null, "", u.toString());
  };
  const cur = OPTIONS.find((o) => o.id === v)!;
  return (
    <div>
      <div className={`mx-auto mb-4 flex flex-wrap items-center gap-2 px-6 ${publicPage ? "max-w-[67rem]" : "max-w-5xl"}`}>
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            onClick={() => pick(o.id)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${v === o.id ? "border-accent bg-accent text-white" : "border-border hover:border-accent"}`}
          >
            {o.label}
          </button>
        ))}
        <p className="ml-2 text-sm text-foreground/70">
          <strong className="font-semibold text-foreground">{cur.label}</strong> ({cur.budget}){publicPage ? "" : `: ${cur.items}`}
        </p>
      </div>
      <section className="relative h-[80vh] min-h-[460px] w-full overflow-hidden border-y border-border">
        <GreenhouseSceneTreehouse key={v} variant={v} viewOnly={publicPage} />
      </section>
    </div>
  );
}
