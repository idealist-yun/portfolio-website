import Link from "next/link";
import type { Toy } from "@/data/toys";

const linkCls = "mr-5 inline-block font-mono text-[11px] uppercase tracking-wider text-accent underline underline-offset-4";

export default function ToyDetail({ toy }: { toy: Toy }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{toy.kind} · {toy.status}</p>
      <h2 className="mt-2 font-serif text-3xl text-foreground">{toy.title}</h2>
      <p className="mt-3 text-[16px] leading-[1.65] text-foreground/80">{toy.what}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-[14px] leading-[1.6] text-foreground/75">
        {toy.points.map((p) => <li key={p}>{p}</li>)}
      </ul>
      <div className="mt-4">
        {toy.playHref && <Link href={toy.playHref} className={linkCls}>{toy.playLabel ?? "Play in your browser"} →</Link>}
        {toy.href && <a href={toy.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{toy.linkLabel} →</a>}
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">{toy.tools}</p>
      {toy.credit && (
        <p className="mt-2 text-xs text-muted">
          <a href={toy.credit.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">{toy.credit.label}</a>
        </p>
      )}
    </div>
  );
}
