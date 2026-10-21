import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Leadership — Ian Lee" };

const items = [
  {
    year: "Jan. 2020 – May 2021",
    title: "President, GRU",
    org: "Start-up strategic consulting club",
    note: "Rebuilt the curriculum and organization structure, led design thinking education, and ran consulting projects with startups across education, beauty, proptech, digital marketing, tourism, personal mobility and smart factory.",
  },
  {
    year: "May 2021 – Oct. 2021",
    title: "President, DeepBridge",
    org: "Regular-customer management AI tool start-up",
    note: "My first startup attempt: customer management software combining POS and CCTV data, registered in the SKKU campus town program. Ended when I enlisted.",
  },
  {
    year: "Mar. 2022 – Jun. 2024",
    title: "Headquarters Battery Commander",
    org: "Republic of Korea Army, First Lieutenant",
    note: "Led 60+ soldiers across six functions: transportation, ammunition, communications, medical, operations and intelligence.",
  },
  {
    year: "Mar. 2022 – Present",
    title: "President, Korea ROTC 60th Officer Corps",
    org: "Alumni association of 3,561 officers",
    note: "Arranged 10 hospital partnerships for members' families and a job fair with Shinhan Financial Group, and promoted veteran recruitment with KB Kookmin Bank and E-Land.",
  },
  {
    year: "Sep. 2026 – Present",
    title: "Career Committee, IPDGA",
    org: "Integrated Product Design Graduate Association, UPenn",
    note: "Building an interest- and career-based alumni dashboard and a newsletter, and linking companies and senior alumni to career opportunities for IPD students.",
  },
];

export default function LeadershipPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeader eyebrow="Leadership" title="Leading, in small teams and large ones." lede="Roles where I was responsible for people, not only for the work." />
      <ul className="divide-y divide-border border-y border-border">
        {items.map((i) => (
          <li key={i.title} className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{i.year}</p>
            <div>
              <h2 className="font-serif text-2xl text-foreground">{i.title}</h2>
              <p className="mt-0.5 text-sm text-foreground/70">{i.org}</p>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{i.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
