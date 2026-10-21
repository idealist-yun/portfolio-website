import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { whyQuote } from "@/data/concept";
import { PageHeader } from "@/components/ui";
import Body from "@/components/Body";
import KanoModel from "@/components/KanoModel";
import PageReader from "@/components/PageReader";
import { projects } from "@/data/projects";
import { trendPages, trendPdf, trendTitle } from "@/data/trend2023";

const origin = projects.find((p) => p.slug === "disability-as-market")!;
const beginning = origin.sections.find((s) => s.heading === "Beginning")!;
const assumption = origin.sections.find((s) => s.heading === "Assumption")!;
const example = origin.sections.find((s) => s.heading.startsWith("Example"))!;
// Beginning: the first paragraph is my own motive; the rest (and the cover image) belong to the book.
const motive = beginning.body.slice(0, 1);
const bookIntro = beginning.body.slice(1).filter((b) => typeof b === "string" || "img" in b);


export const metadata: Metadata = { title: "Disability — Ian Lee" };

const cards = [
  { href: "#social-trends", title: "2023 Social Trends", sub: "Book chapter", image: "/images/trend2023/cover.jpg", contain: true },
  { href: "/project/disability-as-market", title: "NRC", sub: "Research + hackathon", image: "/images/full/disability-as-market-04.jpg" },
  { href: "/research/disability-persona-augmentation", title: "Graduate thesis", sub: "Persona augmentation", image: "/images/cards/disability-persona-augmentation.jpg" },
  { href: null, title: "TOM@Penn", sub: "Guided Hands", image: null },
  { href: "/greenhouse", title: "Spatial Design for Neurodivergent", sub: "Greenhouse", image: "/images/greenhouse/9104.jpg" },
];


const next = [
  { href: "/research/idd-agent-simulation", title: "IDD agent simulation testbed", kind: "Research, in progress" },
  { href: "/project/saihst-hospital-metaverse", title: "Hospital inpatient app", kind: "Samsung hospital (SAIHST)" },
];

export default function DisabilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 [&_p]:max-w-none [&_ul]:max-w-none [&_h3+p]:max-w-none">
      <PageHeader eyebrow="Disability" title="The question behind everything else." lede={`“${whyQuote}”`} />

      <ul className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {cards.map((c) => {
          const inner = (
            <>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-white">
                {c.image ? (
                  <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 190px, (min-width: 640px) 30vw, 46vw" className={`${"contain" in c && c.contain ? "object-contain p-3" : "object-cover"} transition-transform duration-300 group-hover:scale-105`} />
                ) : (
                  <div className="flex h-full items-end bg-accent p-3">
                    <span className="font-serif text-2xl leading-none text-white">Guided Hands</span>
                  </div>
                )}
              </div>
              <p className="mt-2 font-serif text-[17px] leading-snug text-foreground group-hover:text-accent">{c.title}</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{c.sub}</p>
            </>
          );
          return (
            <li key={c.title} className="min-w-0">
              {c.href ? (
                <Link href={c.href} className="group block">{inner}</Link>
              ) : (
                <div className="group block">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="space-y-12">
        <section className="max-w-none">
          <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">Beginning</h2>
          <div className="mt-4 h-px w-10 bg-accent" />
          <Body items={motive} alt={origin.title} />
        </section>
        <section className="max-w-none">
          <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">{assumption.heading}</h2>
          <div className="mt-4 h-px w-10 bg-accent" />
          <Body items={assumption.body.filter((b) => typeof b === "string")} alt={origin.title} />
          <KanoModel />
        </section>
        <section className="max-w-none">
          <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">{example.heading}</h2>
          <div className="mt-4 h-px w-10 bg-accent" />
          <Body items={example.body} alt={origin.title} />
        </section>
      </div>

      <section id="social-trends" className="mt-14 scroll-mt-24">
        <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">2023 Social Trends</h2>
        <div className="mt-4 h-px w-10 bg-accent" />
        <Body items={bookIntro} alt={origin.title} />
        <PageReader pages={trendPages} pdf={trendPdf} title={trendTitle} />
      </section>

      <h2 className="mt-14 font-serif text-2xl text-foreground">Related work</h2>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {next.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="group flex items-baseline justify-between gap-4 py-5">
              <span className="font-serif text-xl text-foreground group-hover:text-accent">{t.title}</span>
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-muted">{t.kind}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
