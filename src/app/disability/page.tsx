import type { Metadata } from "next";
import Link from "next/link";
import { whyQuote } from "@/data/concept";
import { PageHeader } from "@/components/ui";
import PageReader from "@/components/PageReader";

const trendPages = Array.from({ length: 27 }, (_, n) => `/images/trend2023/p-${String(n + 1).padStart(2, "0")}.jpg`);

export const metadata: Metadata = { title: "Disability — Ian Lee" };

const kano = [
  { quality: "Must-be", means: "Dissatisfaction if missing", answer: "Universal design" },
  { quality: "One-dimensional", means: "Satisfaction rises with performance", answer: "Assistive technology" },
  { quality: "Attractive", means: "Delight nobody asked for", answer: "Service design", open: true },
];

const threads = [
  {
    when: "2023",
    href: "/project/disability-as-market",
    title: "2023 Social Trends",
    reader: true,
    body: "A chapter for a publishing project with graduate students from law, statistics, biotechnology and service design. It first put the idea on paper: disability as a market, not only welfare.",
  },
  {
    when: "2023 – 2024",
    href: "/project/disability-as-market",
    title: "National Rehabilitation Center research and hackathon",
    body: "To test that idea I joined an NRC project observing and interviewing people with developmental disabilities, stroke and spinal cord injury, mapped their daily-life journeys, and worked out how the proposed technologies could be commercialized and extended to non-disabled users. NRC could analyze but not propose solutions, so I then planned a hackathon with SKKU and NRC where students built services from that journey data.",
  },
  {
    when: "Penn",
    title: "TOM at Penn",
    body: "Tikkun Olam Makers. Building low-cost assistive devices with clinicians and users. I am working on Guided Hands, a mechanical writing aid that turns large arm movements into pen control for people with limited fine-motor ability, redesigned to slide quietly, tightly and cheaply.",
  },
  {
    when: "Penn",
    href: "/greenhouse",
    title: "Greenhouse",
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
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader eyebrow="Disability" title="The question behind everything else." lede={`“${whyQuote}”`} />

      <section className="max-w-2xl">
        <p className="text-[15px] leading-relaxed text-muted">
          My younger sibling has a developmental disability. I made it my mission to improve the lives of people with disabilities and to ease the guilt their families carry. Studying service design and business, I came to believe this has to be approached inside the market, not only through welfare.
        </p>
        <h2 className="mt-10 font-serif text-2xl text-foreground">Reading disability through the Kano model</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Kano separates quality into what people expect, what scales with performance, and what delights. Mapping disability approaches onto it left one slot empty.
        </p>
      </section>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {kano.map((k) => (
          <div key={k.quality} className={`rounded-lg border p-5 ${k.open ? "border-accent" : "border-border"}`}>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{k.quality}</p>
            <p className="mt-1 text-sm text-muted">{k.means}</p>
            <p className={`mt-3 font-serif text-xl ${k.open ? "text-accent" : "text-foreground"}`}>{k.answer}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
        The attractive layer is where a market can be built. The Bradley Timepiece, a tactile watch made for blind users, raised $600,000 on Kickstarter in 2013, and about 98% of its sales came from sighted customers. I used the same logic in 2023 to predict that AirPods would take on hearing aid functions.
      </p>

      <h2 className="mt-14 font-serif text-2xl text-foreground">Projects, in order</h2>
      <ol className="mt-4 divide-y divide-border border-y border-border">
        {threads.map((t) => (
          <li key={t.title} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{t.when}</p>
            <div>
              <h3 className="font-serif text-xl text-foreground">
                {t.href ? <Link href={t.href} className="hover:text-accent">{t.title}</Link> : t.title}
              </h3>
              <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-muted">{t.body}</p>
              {t.reader && <PageReader pages={trendPages} pdf="/files/2023-social-trend-chapter.pdf" title="2023 Social Trend: Disability & Universal Design" />}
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
