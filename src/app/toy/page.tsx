import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Toy — Ian Lee" };

const toys = [
  {
    title: "Pendleton Revolution",
    kind: "Fan game",
    status: "In development",
    image: "/images/toy/pendleton-art.jpg",
    contain: false,
    playHref: "/toy/pendleton",
    credit: { label: "Art: official illustration of the novel, from its Tumblbug campaign", href: "https://tumblbug.com/pendleton2" },
    what: "A game I am making as a fan of a Korean web novel. You walk around the novel's academy as one of its characters, in a top-down pixel adventure that switches to 3D action for fights.",
    points: [
      "Two playable characters, chosen at the start",
      "The academy grounds, hallways, a dorm room and a prison, linked by doors you can walk through",
      "A fountain plaza, flower beds and lamps laid out to match the places in the novel",
    ],
    tools: "Godot 4 · GDScript · PC",
  },
  {
    title: "TradingAgents Lite",
    kind: "Research agent",
    status: "Working prototype",
    image: "/images/toy/tradingagents.jpg",
    contain: false,
    playHref: "/toy/tradingagents",
    playLabel: "Try the demo",
    what: "A small team of AI analysts that researches a stock the way a trading desk would, then writes up a BUY, HOLD or SELL view with its reasons. It is deliberately not an auto-trading bot: the output is a research note that a person reads and judges.",
    points: [
      "Analysts for market data, technicals, fundamentals and sentiment each score the stock",
      "A bull and a bear argue in a research room, a trader proposes, a risk officer sets limits and a chief decides",
      "The report shows confidence, maximum position and stop loss, plus the evidence behind each score",
      "Works for US and Korean tickers, and shows the whole process as an office you can watch",
    ],
    tools: "Python · Multi-agent · Web UI",
  },
  {
    title: "dots.mag",
    kind: "Magazine",
    status: "Issue 01 live",
    image: "/images/toy/dotsmag-site.jpg",
    contain: false,
    href: "https://courtney-shin.github.io/gru-up-wireframe-1/index.html",
    linkLabel: "Visit dots mag",
    what: "A magazine about business, design and engineering, made by GRU alumni with the Service Design Lab at Sungkyunkwan University and published twice a year. Its line is \u201ceverything starts from a dot.\u201d Issue 01 (June 2026) looks at how the vehicle industry changes, from racing culture to the software-defined vehicle.",
    points: [
      "Each article follows one research template: a question, evidence and method, a visual, and a conclusion",
      "Topics include F1 as the industry's lab, what makes a brand feel luxurious, whether electric cars really pay off and how much people would pay for an AI taxi",
      "Written by undergraduates, with feedback and direction from me",
      "The magazine has its own site, with Korean and English versions",
    ],
    tools: "Editorial · Research · Design",
  },
];

export default function ToyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader wide eyebrow="Toy" title="Things I make for fun." lede="Small projects with no client and no deadline: a game, a research agent and a magazine." />
      <ul className="space-y-16">
        {toys.map((t) => (
          <li key={t.title} className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-black">
                <Image src={t.image} alt={t.title} fill sizes="(min-width: 768px) 440px, 100vw" className={t.contain ? "object-contain" : "object-cover"} />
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
                <Link href={t.playHref} className="mt-4 mr-5 inline-block rounded-full border border-foreground px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background">{t.playLabel ?? "Play in your browser"} →</Link>
              )}
              {t.href && (
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="mt-4 mr-5 inline-block rounded-full border border-foreground px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background">{t.linkLabel} →</a>
              )}
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">{t.tools}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
