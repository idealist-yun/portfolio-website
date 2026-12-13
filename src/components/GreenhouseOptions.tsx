"use client";

import { useEffect, useState } from "react";
import GreenhouseSceneTreehouse, { type TreehouseVariant } from "@/components/GreenhouseSceneTreehouse";

const OPTIONS: { id: TreehouseVariant; label: string; budget: string; items: string }[] = [
  { id: "low", label: "Low", budget: "up to $500", items: "Four wood folding walls, standing fan, three floor lamps, whiteboard wallpaper, frosted film, three round coffee tables, leaf film on the roof; current couches, tables, red chairs, bean bag and papasan chairs" },
  { id: "medium", label: "Medium", budget: "$800 to $1,000", items: "Kraft paper accordion walls, raised metal planter, 8 x 10 ft area rug, standing fan, two floor lamps, one sheet of whiteboard wallpaper, frosted film, three round coffee tables, one new bean bag, leaf-cut fabric; current couches, tables, four red chairs and papasan chairs" },
  { id: "high", label: "High", budget: "no set limit", items: "Long curved couch, dark-wood bar table on the Den wall, custom fin wall, raised metal planter, frosted film, three floor lamps, a new bean bag chair, the current papasan chairs, wood floor and carpet, overhead AC control, light lines, and a tree whose branches carry a leaf-shadow canopy into the glass rooms" },
];

export default function GreenhouseOptions() {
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
      <div className="mx-auto mb-4 flex max-w-5xl flex-wrap items-center gap-2 px-6">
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
          <strong className="font-semibold text-foreground">{cur.label}</strong> ({cur.budget}): {cur.items}
        </p>
      </div>
      <section className="relative h-[80vh] min-h-[460px] w-full overflow-hidden border-y border-border">
        <GreenhouseSceneTreehouse key={v} variant={v} />
      </section>
    </div>
  );
}
