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
  { href: "#nrc", title: "NRC", sub: "Research + hackathon", image: "/images/full/disability-as-market-04.jpg" },
  { href: "/research/disability-persona-augmentation", title: "Graduate thesis", sub: "Persona augmentation", image: "/images/cards/disability-persona-augmentation.jpg" },
  { href: "#tom", title: "TOM@Penn", sub: "Guided Hands", image: null },
  { href: "/greenhouse", title: "Spatial Design for Neurodivergent", sub: "Greenhouse", image: "/images/greenhouse/9104.jpg" },
];

const threads = [
  {
    id: "social-trends",
    when: "2023",
    title: "2023 Social Trends",
    book: true,
    body: "A chapter for a publishing project with graduate students from law, statistics, biotechnology and service design. It first put the idea on paper: disability as a market, not only welfare.",
  },
  {
    id: "nrc",
    when: "2023 – 2024",
    href: "/project/disability-as-market",
    title: "National Rehabilitation Center research and hackathon",
    body: "To test that idea I joined an NRC project observing and interviewing people with developmental disabilities, stroke and spinal cord injury, mapped their daily-life journeys, and worked out how the proposed technologies could be commercialized and extended to non-disabled users. NRC could analyze but not propose solutions, so I then planned a hackathon with SKKU and NRC where students built services from that journey data.",
  },
  {
    id: "tom",
    when: "Penn",
    title: "TOM at Penn",
    body: "Tikkun Olam Makers. Building low-cost assistive devices with clinicians and users. I am working on Guided Hands, a mechanical writing aid that turns large arm movements into pen control for people with limited fine-motor ability, redesigned to slide quietly, tightly and cheaply.",
  },
  {
    when: "Penn",
    href: "/greenhouse",
    title: "Spatial Design for Neurodivergent",
    body: "A stylized 3D model of Gregory College House's Greenhouse, built from site observations, photos and a sensory and social map.",
  },
];

const next = [
  { href: "/research/disability-persona-augmentation", title: "Data-driven disability persona augmentation", kind: "Graduate thesis" },
  { href: "/research/idd-agent-simulation", title: "IDD agent simulation testbed", kind: "Research, in progress" },
  { href: "/project/saihst-hospital-metaverse", title: "Hospital inpatient app", kind: "Samsung hospital (SAIHST)" },
];

export default function DisabilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 [&_p]:max-w-none [&_ul]:max-w-none [&_h3+p]:max-w-none">
      <PageHeader eyebrow="Disability" title="The question behind everything else." lede={`“${whyQuote}”`} />

      <ul className="-mx-6 mb-14 flex gap-4 overflow-x-auto px-6 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {cards.map((c) => (
          <li key={c.title} className="w-44 shrink-0 lg:w-auto">
            <Link href={c.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-white">
                {c.image ? (
                  <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 190px, 176px" className={`${"contain" in c && c.contain ? "object-contain p-3" : "object-cover"} transition-transform duration-300 group-hover:scale-105`} />
                ) : (
                  <div className="flex h-full items-end bg-accent p-3">
                    <span className="font-serif text-2xl leading-none text-white">Guided Hands</span>
                  </div>
                )}
              </div>
              <p className="mt-2 font-serif text-[17px] leading-snug text-foreground group-hover:text-accent">{c.title}</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{c.sub}</p>
            </Link>
          </li>
        ))}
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

      <h2 className="mt-14 font-serif text-2xl text-foreground">Projects, in order</h2>
      <ol className="mt-4 divide-y divide-border border-y border-border">
        {threads.map((t) => (
          <li key={t.title} id={t.id} className="scroll-mt-24 grid gap-2 py-6 sm:grid-cols-[8rem_1fr]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.when}</p>
            <div>
              <h3 className="font-serif text-xl text-foreground">
                {t.href ? <Link href={t.href} className="hover:text-accent">{t.title}</Link> : t.title}
              </h3>
              <p className="mt-1 max-w-none text-[15px] leading-relaxed text-muted">{t.body}</p>
              {t.book && (
                <div className="mt-6">
                  <div className="max-w-none">
                    <Body items={bookIntro} alt={origin.title} />
                  </div>
                  <PageReader pages={trendPages} pdf={trendPdf} title={trendTitle} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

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
