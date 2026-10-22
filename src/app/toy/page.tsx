import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { toys } from "@/data/toys";

export const metadata: Metadata = { title: "Toy — Ian Lee" };


export default function ToyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader wide eyebrow="Toy" title="Things I make for fun." lede="Small projects with no client and no deadline: a game, a research agent, a magazine, and things I build by hand." />
      <ul className="space-y-16">
        {toys.map((t) => (
          <li key={t.title} className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-black">
                {t.image ? (
                  <Image src={t.image} alt={t.title} fill sizes="(min-width: 768px) 440px, 100vw" className={t.contain ? "object-contain" : "object-cover"} />
                ) : (
                  <div className="flex h-full items-end bg-[#3b2a1c] p-6">
                    <span className="font-serif text-4xl leading-none text-[#e9d9bd]">{t.title}</span>
                  </div>
                )}
              </div>
              {t.credit && (
                <p className="mt-2 text-xs text-muted">
                  <a href={t.credit.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">{t.credit.label}</a>
                </p>
              )}
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.kind} · {t.status}</p>
              <h2 className="mt-2 font-serif text-3xl text-foreground">{t.title}</h2>
              <p className="mt-3 text-[17px] leading-[1.65] text-foreground/80">{t.what}</p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px] leading-[1.6] text-foreground/75">
                {t.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              {t.playHref && (
                <Link href={t.playHref} className="mt-4 mr-5 inline-block font-mono text-[11px] uppercase tracking-wider text-accent underline underline-offset-4">{t.playLabel ?? "Play in your browser"} →</Link>
              )}
              {t.href && (
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="mt-4 mr-5 inline-block font-mono text-[11px] uppercase tracking-wider text-accent underline underline-offset-4">{t.linkLabel} →</a>
              )}
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">{t.tools}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
