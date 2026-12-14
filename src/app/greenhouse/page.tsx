import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/ui";
import PageReader from "@/components/PageReader";
import SensoryPlan from "@/components/SensoryPlan";
import GreenhouseScene from "@/components/GreenhouseScene";
import GreenhouseSceneToBe from "@/components/GreenhouseSceneToBe";
import GreenhouseSceneTreehouse from "@/components/GreenhouseSceneTreehouse";
import GreenhouseOptions from "@/components/GreenhouseOptions";
import { LazyScene } from "@/components/sceneMobile";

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

      <div className="px-6 pb-3">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Final design · The Treehouse</Eyebrow>
          <p className="mt-2 max-w-xl text-sm text-foreground/70">
            The Greenhouse, renamed and reorganized as four places: the Clubhouse, the Hideout, the Den and the Nest. Three versions of the same plan, by budget.
          </p>
        </div>
      </div>
      <div className="pb-12">
        <GreenhouseOptions publicPage />
      </div>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl space-y-12">
          <div>
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">The question</h2>
            <div className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
              Shared spaces in dorms are usually designed for an average resident. For neurodivergent students, noise, light, crowding and unclear social expectations can decide whether a room is usable at all. I asked: what if the people who use the space shaped it, without anyone having to disclose a diagnosis?
            </p>
          </div>

          <div id="ai" className="scroll-mt-24">
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">How I used AI</h2>
            <div className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
              A floor plan cannot show a resident what a room feels like. I used LLM coding tools to build the 3D models on this page, so that a design idea could be walked through, seen and heard in a browser before anything in the room was moved.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                { name: "Light", text: "The sun moves by date and time of day, using sun angles for Philadelphia, and shows where light and shadow fall in the room." },
                { name: "Sound", text: "Sound can be switched on, so that conversation and room noise become part of judging the layout." },
                { name: "People", text: "Anonymous characters walk the plan in situations built from what interviewees said, quoting them directly. They are illustrations, not recorded events." },
              ].map((c) => (
                <div key={c.name} className="rounded-lg border border-border p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{c.name}</p>
                  <p className="mt-2 text-[16px] leading-[1.65] text-foreground/80">{c.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
              AI wrote and revised code. The questions, the research with residents and the design decisions stayed with people. The models are not to scale, and the simulations are a way to discuss the design, not proof of how people will behave in it.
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
        <LazyScene><GreenhouseScene /></LazyScene>
        <p className="pointer-events-none absolute bottom-4 left-6 hidden text-xs text-muted sm:block">
          Drag to rotate · scroll to zoom · tap a red dot for a photo · not to scale
        </p>
      </section>
      <section className="px-6 pb-16 pt-12">
        <div className="mx-auto max-w-5xl space-y-12">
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
            <PageReader
              single
              title="Sensory & social map"
              slides={[
                <SensoryPlan key="plan" bare />,
                ...[2, 3, 4, 5, 6].map((n) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={n} src={`/images/greenhouse/sensory-${n}.jpg`} alt="Annotated photo of a Greenhouse area with sensory and social notes" className="h-auto w-full bg-white" />
                )),
              ]}
            />
            <p className="mt-2 text-sm text-muted">The floor plan with five sensory and social layers, then annotated views: entrance to the Greenhouse, entrance to the kitchen, the table, the couch and the hidden couch. Swipe or use the arrows.</p>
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
              Redesign in progress. A small group of neurodivergent students will give input alongside the general residents, and the two kinds of input are reconciled in one prototype. The 3D model above shows the Greenhouse as it is today, and the redesign below develops from it.
            </p>
          </div>
        </div>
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
        <LazyScene><GreenhouseSceneToBe /></LazyScene>
        <p className="pointer-events-none absolute bottom-4 left-6 hidden text-xs text-muted sm:block">
          Drag to rotate · scroll to zoom · tap a red dot for a photo · not to scale
        </p>
      </section>

      <section className="px-6 pb-16 pt-14">
        <div className="mx-auto max-w-5xl space-y-12">
          <div>
            <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">How the redesign was reasoned</h2>
            <div className="mt-4 h-px w-10 bg-accent" />
            <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
              The Greenhouse today has no clear reason to enter and stay. Residents told us that when someone is already there, walking in feels like an intrusion. So the redesign does not add one more function. It changes what each corner is for, and where its seats are looking.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-foreground">1. What the research said</h3>
            <ul className="mt-4 list-disc space-y-3 pl-6 text-[18px] leading-[1.7] text-foreground/80">
              <li><strong className="font-semibold text-foreground">Purpose is unclear.</strong> Most residents spend time outside their rooms to study and to meet friends. The Greenhouse does not obviously offer either.</li>
              <li><strong className="font-semibold text-foreground">Distance is a choice.</strong> In card sorting, students wanted to pick their social distance in a shared space: alone, alone together, one-to-one or a small group.</li>
              <li><strong className="font-semibold text-foreground">The vibe they want.</strong> Warm, lived-in, cozy, connected to nature. They avoided rooms that feel empty, formal or overly polished.</li>
              <li><strong className="font-semibold text-foreground">Closing a door is not enough.</strong> In rapid prototyping, a closed door cut the noise but not the visual disturbance. The glass boundary toward the guard desk, the gaps in planting and people walking past outside kept breaking concentration.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-foreground">2. The principle</h3>
            <p className="mt-4 text-[18px] leading-[1.7] text-foreground/80">
              Control visual exposure and social intensity, not only noise. Direct views toward nature or toward one another, not toward passing people. Where nature acts as a visual buffer, seats look outward. Where the guard desk or foot traffic is exposed, seats look inward or are screened.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-foreground">3. How each zone was reassigned</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                { name: "Social space", move: "Study, meals and events share the space. The two white tables are turned and set in a row with chairs on the north side, so seated people look toward the greenhouse. The navy laundry cart is removed, and the tables keep their wheels for event layouts. A black curtain on the glass toward the guard desk is closed by default." },
                { name: "Hidden space", move: "A small-group room for two or three people, with three chairs along the west glass facing a movable screen. Giving it a clear purpose answers the worry that a group already inside makes it unwelcome. A curtain at the edge opens and closes it." },
                { name: "Reading station", move: "A one-person corner in the south-east, with a bean bag, a side panel and a shelf overhead. A deep canopy and a white screen on the glass mean no eye contact with people outside." },
                { name: "Guard boundary", move: "Not an activity zone but a support: a curtain between the social table and the guard desk that softens movement and eye contact without removing the guard's presence." },
              ].map((z) => (
                <div key={z.name} className="rounded-lg border border-border p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{z.name}</p>
                  <p className="mt-2 text-[16px] leading-[1.65] text-foreground/80">{z.move}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-foreground">Still open</h3>
            <p className="mt-4 text-[18px] leading-[1.7] text-foreground/80">
              The central sofa area has no defined role yet, and it is the natural place for a one-to-one seat. Study seating is limited, and the warm, lived-in feeling is weaker than the research asked for. Screens that block eye contact also block the view of plants, so how to separate the two is still being worked out.
            </p>
          </div>
        </div>
      </section>

      <div className="px-6 pb-3">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Earlier design · The Treehouse</Eyebrow>
          <p className="mt-2 max-w-xl text-sm text-foreground/70">
            The Greenhouse, renamed and reorganized as four places: the Clubhouse, the Hideout, the Den and the Nest. Move the sun through the day and the fin wall draws light stripes across the Campfire.
          </p>
        </div>
      </div>
      <section className="relative h-[72vh] min-h-[420px] w-full overflow-hidden border-y border-border">
        <LazyScene><GreenhouseSceneTreehouse /></LazyScene>
        <p className="pointer-events-none absolute bottom-4 left-6 hidden max-w-[40%] text-xs text-muted sm:block">
          Drag to rotate · scroll to zoom · not to scale · sun angles for Philadelphia, building orientation assumed
        </p>
      </section>
      <div className="pb-24" />
    </div>
  );
}
