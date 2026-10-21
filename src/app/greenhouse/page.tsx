import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/ui";
import GreenhouseScene from "@/components/GreenhouseScene";
import GreenhouseSceneToBe from "@/components/GreenhouseSceneToBe";

export const metadata: Metadata = {
  title: "The Greenhouse — Ian Lee",
  description:
    "A stylized 3D model of Gregory College House's Greenhouse, built from site observations, photos and a sensory and social map.",
};

export default function GreenhousePage() {
  return (
    <div>
      <header className="px-6 pb-8 pt-12 sm:pt-16">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>IPD5280 · Design for Contemporary Accessibility</Eyebrow>
          <h1 className="mt-3 max-w-4xl text-balance font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            Spatial Design for Neurodivergent Students: redesigning a shared dorm space with its residents
          </h1>
          <p className="mt-6 max-w-none text-xl leading-relaxed text-foreground/80">
            A participatory redesign of the Greenhouse in Gregory College House at Penn, so that a common room works for students whose sensory and social needs differ, including neurodivergent students.
          </p>
        </div>
      </header>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl space-y-12">
          <div>
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">The question</h2>
            <div className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
              Shared spaces in dorms are usually designed for an average resident. For neurodivergent students, noise, light, crowding and unclear social expectations can decide whether a room is usable at all. I asked: what if the people who use the space shaped it, without anyone having to disclose a diagnosis?
            </p>
          </div>

          <div>
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">What I did</h2>
            <div className="mt-4 h-px w-10 bg-accent" />
            <ul className="mt-5 list-disc space-y-3 pl-6 text-[18px] leading-[1.7] text-foreground/80">
              <li><strong className="font-semibold text-foreground">Site study.</strong> Visited the Greenhouse and its surrounding rooms, photographed them, and built a sensory and social map.</li>
              <li><strong className="font-semibold text-foreground">Map survey.</strong> 23 residents marked their three favorite places on campus, what they do there, and why. The answers show which roles and conditions a good space needs to offer.</li>
              <li><strong className="font-semibold text-foreground">Card sorting.</strong> Residents choose atmosphere photos for how they want the Greenhouse to feel, and give reasons in their own words.</li>
              <li><strong className="font-semibold text-foreground">3D model.</strong> A stylized model of the Greenhouse as it is today, and a redesign built from the same model.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">Sensory &amp; social map</h2>
            <div className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
              I walked through the Greenhouse, the kitchen, the aisle and the table area and marked what I noticed: noise, smell, visual disturbance, crowding and temperature. Each note sits where it happened, on the floor plan and on photos of the spaces.
            </p>
            <figure className="mt-6">
              <div className="overflow-hidden rounded-lg border border-border bg-white">
                <Image src="/images/greenhouse/sensory-1.jpg" alt="Floor plan of the Greenhouse area with sensory and social icons for noise, smell, visual, crowd and temperature" width={1800} height={1013} className="h-auto w-full" />
              </div>
              <figcaption className="mt-2 text-sm text-muted">Floor plan with the five sensory and social layers.</figcaption>
            </figure>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="overflow-hidden rounded-lg border border-border bg-white">
                  <Image src={`/images/greenhouse/sensory-${n}.jpg`} alt="Annotated photo of a Greenhouse area with sensory and social notes" width={1800} height={1013} className="h-auto w-full" />
                </div>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">Annotated views: entrance to the Greenhouse, entrance to the kitchen, the table, the couch and the hidden couch.</p>
          </div>

          <figure>
            <div className="overflow-hidden rounded-lg border border-border bg-white">
              <Image src="/images/greenhouse/study-heatmap.jpg" alt="Map survey heatmap of favorite places on the Penn campus, 23 respondents" width={1800} height={1203} className="h-auto w-full" />
            </div>
            <figcaption className="mt-2 text-sm text-muted">Map survey heatmap. 23 respondents, 66 picks. Van Pelt Library is the hot spot, with Houston Hall and Gregory next.</figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-lg border border-border bg-white">
              <Image src="/images/greenhouse/study-reasons.jpg" alt="Table of why residents use their favorite places and what they do there" width={1800} height={1339} className="h-auto w-full" />
            </div>
            <figcaption className="mt-2 text-sm text-muted">Why people use their favorite spots, and what they do there. These roles and conditions are what the Greenhouse is redesigned to offer.</figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-lg border border-border bg-white">
              <Image src="/images/greenhouse/study-cardsort-protocol.jpg" alt="Two-round card sorting protocol: vibes without people, then activities with people" width={1800} height={1560} className="h-auto w-full" />
            </div>
            <figcaption className="mt-2 text-sm text-muted">Card sorting protocol. Round 1 picks atmospheres without people, round 2 picks atmospheres with people and activity. Each pick gets a reason and a one-word definition.</figcaption>
          </figure>

          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {["a", "b", "c", "d", "e"].map((k) => (
                <div key={k} className="relative aspect-square overflow-hidden rounded-lg border border-border bg-white">
                  <Image src={`/images/greenhouse/study-session-${k}.jpg`} alt="Map survey and card sorting session with residents" fill sizes="(min-width: 640px) 190px, 46vw" className="object-cover" />
                </div>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">Map survey and card sorting sessions in the dorm.</p>
          </div>

          <div>
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">Where it stands</h2>
            <div className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
              Redesign in progress. A small group of neurodivergent students will give input alongside the general residents, and the two kinds of input are reconciled in one prototype. The 3D models below show the Greenhouse as it is today and the redesign as it develops.
            </p>
          </div>
        </div>
      </section>

      <div className="px-6 pb-3">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>As-Is</Eyebrow>
        </div>
      </div>
      <section className="relative h-[72vh] min-h-[420px] w-full overflow-hidden border-y border-border">
        <GreenhouseScene />
        <p className="pointer-events-none absolute bottom-4 left-6 text-xs text-muted">
          Drag to rotate · scroll to zoom · tap a red dot for a photo · not to scale
        </p>
      </section>
      <div className="px-6 pb-3 pt-12">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>To-Be</Eyebrow>
          <p className="mt-2 max-w-xl text-sm text-foreground/70">
            The redesign. Starts as a copy of the As-Is model.
          </p>
        </div>
      </div>
      <section className="relative h-[72vh] min-h-[420px] w-full overflow-hidden border-y border-border">
        <GreenhouseSceneToBe />
        <p className="pointer-events-none absolute bottom-4 left-6 text-xs text-muted">
          Drag to rotate · scroll to zoom · tap a red dot for a photo · not to scale
        </p>
      </section>
    </div>
  );
}
