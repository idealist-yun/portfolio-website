import Image from "next/image";
import Link from "next/link";
import { research, statusOrder, type ResearchItem } from "@/data/research";
import { placement } from "@/data/researchMap";

const domainColor: Record<string, string> = {
  "Disability & Accessibility": "#34508f",
  "Military & HR": "#3d6a49",
  "Industrial Engineering": "#8a5a2b",
  Healthcare: "#8a3a4a",
  "Consumer Experience": "#9c7a1d",
  "Public Communication": "#2f7f96",
};
const statusDot: Record<string, string> = {
  Published: "bg-foreground",
  "In Progress": "bg-accent",
  Planned: "border border-dashed border-foreground/50",
};

function Row({ item }: { item: ResearchItem }) {
  const href = item.href ?? `/research/${item.slug}`;
  const color = domainColor[item.topics[0]] ?? "#444";
  return (
    <Link href={href} className="group grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-4">
      <div className="relative h-[66px] overflow-hidden rounded-sm border border-border" style={{ background: color }}>
        {item.images?.[0] ? (
          <Image src={item.images[0]} alt="" fill sizes="88px" className="object-cover" />
        ) : (
          <span className="absolute inset-0 flex items-end p-2 font-serif text-[11px] leading-tight text-[#f3ead2]">{placement[item.slug]?.short ?? ""}</span>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="line-clamp-2 font-serif text-[16.5px] leading-snug text-foreground group-hover:text-accent">{item.title}</h3>
        <p className="mt-1 flex items-start gap-2 font-mono text-[10.5px] uppercase tracking-wider text-muted">
          <span className={`mt-[3px] inline-block h-2 w-2 shrink-0 rounded-full ${statusDot[item.status]}`} aria-hidden />
          {[item.status, item.venue ?? item.topics[0], item.date].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-foreground/70">{item.summary}</p>
      </div>
    </Link>
  );
}

export default function ResearchIndex() {
  return (
    <div className="space-y-10">
      {statusOrder.map((status) => {
        const items = research.filter((r) => r.status === status);
        if (items.length === 0) return null;
        return (
          <section key={status}>
            <h3 className="border-b border-border pb-2 font-serif text-lg text-foreground">{status} <span className="font-mono text-[11px] text-muted">{items.length}</span></h3>
            <div className="grid gap-x-10 divide-y divide-border md:grid-cols-2 md:divide-y-0">
              {items.map((r) => (
                <div key={r.slug} className="md:border-b md:border-border"><Row item={r} /></div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
