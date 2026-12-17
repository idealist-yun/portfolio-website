import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/ui";
import PageReader from "@/components/PageReader";
import SensoryPlan from "@/components/SensoryPlan";
import GreenhouseScene from "@/components/GreenhouseScene";
import GreenhouseOptions from "@/components/GreenhouseOptions";
import { LazyScene } from "@/components/sceneMobile";
import TeaserVideo from "@/components/TeaserVideo";

export const metadata: Metadata = {
  title: "The Greenhouse — Ian Lee",
  description:
    "A team co-design project that turns a shared dorm room at Penn into the Treehouse, with the key decisions, the testing and the final presentation.",
};

// Exported slides of the final presentation. The section appears once the images are in this folder.
const deckDir = path.join(process.cwd(), "public/images/greenhouse/deck");
const decisions = [
  {
    title: "Design for all residents, with neurodivergent students at the center",
    saw: "Residents found the room unclear and awkward. Neurodivergent students could say exactly which small stressors made it unusable.",
    did: "We co-designed with neurodivergent students and Gregory residents, and checked in with staff and experts.",
    why: "A way to step away, lasting quiet, warm light and a homey room were their needs, and none of them shut other residents out.",
  },
  {
    title: "Change the room itself",
    saw: "At midterm we had three directions: an app that shows what the room is like, a modular furniture landscape, and a spatial plan with zones.",
    did: "We took the spatial plan.",
    why: "The space was the biggest barrier, and it was what our partner at Gregory could actually change and maintain.",
  },
  {
    title: "Split one room into four zones",
    saw: "Two or three people in the room made it read as taken. One resident: “Okay, let’s find another place.”",
    did: "Clubhouse, Hideout, Den and Nest, from small group to alone. The social Clubhouse sits by the door and kitchen.",
    why: "Someone in one zone no longer occupies the whole room, and the other zones stay quieter.",
  },
  {
    title: "Control what people see, not only what they hear",
    saw: "Glass walls and the security desk outside made students feel watched.",
    did: "Frosted film toward the hallway and desk, more plants outside the back glass, fin walls, and calm zones away from the desk.",
    why: "Closing a door cuts noise but leaves people in view.",
  },
  {
    title: "Treat heat as a design problem",
    saw: "Testing turned up something we had not planned for: the room runs hot, and some students have trouble regulating body temperature.",
    did: "A standing fan in the low and medium versions, overhead AC and a control panel in the high version.",
    why: "For these students, reducing heat mattered more than reducing noise.",
  },
  {
    title: "Offer three budgets for one plan",
    saw: "Our partner asked us to keep the mural and the existing furniture. Larger funding could take one to two semesters.",
    did: "Low (about $500), medium (about $1,000) and high. The two cheaper versions reuse the old furniture.",
    why: "Gregory can start now without giving up the zones.",
  },
];

const tested = [
  { h: "Four zones let people use a spot while others are there", r: "Partly confirmed", n: "Simple dividers made the zones easy to read, but we tested one person at a time." },
  { h: "Frosted glass and more plants reduce the fishbowl effect", r: "Confirmed", n: "Facing the desk felt exposed and bright. With frosted glass and fin walls, students were comfortable facing outside." },
  { h: "Curved sound-absorbing walls make the room less distracting", r: "Partly confirmed", n: "Echo bothered students more than vent noise. Moving the rug already softened it. We still need sound readings." },
];

const changes = [
  ["Co-design testing", "Tall fin walls at the entrance felt closed off", "Shorter walls by the entrance, taller at the sides"],
  ["Co-design testing", "Students wanted a place for laptops and books", "A shelf next to the whiteboard"],
  ["Expert reviewers", "Signs should say what you can do there", "A sign that describes each zone"],
  ["Teaching team", "Tables get loud and paths are too tight", "Fewer seats and more space between zones"],
  ["Gregory partner", "Keep the mural and the existing furniture", "Dividers go around the mural, and cheaper versions reuse furniture"],
  ["Gregory partner", "Events bring food and foot traffic", "Food stays in the kitchen, events happen in the room"],
];

function Heading({ id, children }: { id: string; children: string }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="font-serif text-3xl font-semibold text-foreground">{children}</h2>
      <div className="mt-4 h-px w-10 bg-accent" />
    </div>
  );
}

const body = "mt-5 text-[18px] leading-[1.7] text-foreground/80";

export default function GreenhousePage() {
  const deck = fs.existsSync(deckDir)
    ? fs.readdirSync(deckDir).filter((f) => f.endsWith(".jpg")).sort().map((f) => `/images/greenhouse/deck/${f}`)
    : [];
  return (
    <div>
      <header className="px-6 pb-4 pt-6">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>IPD5280 · Design for Contemporary Accessibility · Team project</Eyebrow>
          <h1 className="mt-2 text-balance font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
            Spatial Design for Neurodivergent Students: redesigning a shared dorm space with its residents
          </h1>
          <p className="mt-3 text-base leading-relaxed text-foreground/80">
            Students did not know what the Greenhouse in Gregory College House was for, and anyone already inside made it feel taken. We redesigned it as the Treehouse, a room with four zones.
          </p>
        </div>
      </header>

      <div className="px-6 pb-6">
        <div className="mx-auto max-w-5xl">
          <TeaserVideo
            src="/images/greenhouse/treehouse-teaser.mp4"
            poster="/images/greenhouse/treehouse-teaser-poster.jpg"
            label="A 30 second night walkthrough of the Treehouse"
          />
        </div>
      </div>

      <div id="model" className="scroll-mt-24">
        <GreenhouseOptions publicPage />
      </div>
      <p className="mx-auto mt-2 max-w-[67rem] px-6 text-sm text-muted">The final design in 3D. Drag to look around, switch the budget, or take control of YOU and walk in.</p>

      <div className="px-6 pb-10">
        <div className="mx-auto max-w-5xl">
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Team</p>
              <p className="mt-2 text-[16px] leading-[1.65] text-foreground/80">Jolina Huang, Yun Lee and Chloe Wang.</p>
            </div>
            <div className="rounded-lg border border-accent p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">My contribution</p>
              <p className="mt-2 text-[16px] leading-[1.65] text-foreground/80">
                The three of us did the sensory mapping, interviews, zoning and testing together. Toward the end I focused on the 3D models: today&apos;s room, the Treehouse and its three budget versions, which you can explore below.
              </p>
            </div>
          </div>
          <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            {[["research", "Research"], ["decisions", "Decisions"], ["codesign", "Co-design"], ["final", "Final design"], ...(deck.length ? [["presentation", "Presentation"]] : []), ["reflection", "Open questions"]].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-accent">{label}</a>
            ))}
          </nav>
        </div>
      </div>

      <div className="px-6 pb-3 pt-6">
        <div className="mx-auto max-w-5xl">
          <Heading id="research">1. Research</Heading>
          <p className={body}>We started with the room as it is today. Drag the model to look around.</p>
        </div>
      </div>
      <section className="relative mt-4 h-[72vh] min-h-[420px] w-full overflow-hidden border-y border-border">
        <LazyScene><GreenhouseScene /></LazyScene>
        <p className="pointer-events-none absolute bottom-4 left-6 hidden text-xs text-muted sm:block">
          Drag to rotate · scroll to zoom · tap a red dot for a photo · not to scale
        </p>
      </section>
      <section className="px-6 pb-16 pt-12">
        <div className="mx-auto max-w-5xl space-y-12">
          <ul className="list-disc space-y-3 pl-6 text-[18px] leading-[1.7] text-foreground/80">
            <li><strong className="font-semibold text-foreground">Sensory mapping.</strong> Vent and kitchen noise, dim nights, heat with no control, and glass walls facing the security desk.</li>
            <li><strong className="font-semibold text-foreground">Map survey, 23 residents.</strong> Students leave Gregory mainly to study and socialize, although Gregory offers similar places.</li>
            <li><strong className="font-semibold text-foreground">Card sorting.</strong> Students picked cozy, calm and inviting rooms without added pressure.</li>
            <li><strong className="font-semibold text-foreground">Interviews.</strong> There is no clear reason to go in, and it feels intrusive if someone is already there.</li>
          </ul>
          <div>
            <h3 className="font-serif text-2xl text-foreground">Sensory &amp; social map</h3>
            <p className={body}>
              We walked through the Greenhouse, the kitchen, the aisle and the table area and marked noise, smell, visual disturbance, crowding and temperature where each happened.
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

        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <Heading id="decisions">2. Key decisions</Heading>
          <ol className="mt-8 space-y-4">
            {decisions.map((d, i) => (
              <li key={d.title} className="rounded-lg border border-border p-5 sm:p-6">
                <h3 className="font-serif text-2xl text-foreground"><span className="mr-3 text-accent">{i + 1}</span>{d.title}</h3>
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                  {[["What we saw", d.saw], ["What we decided", d.did], ["Why", d.why]].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">{k}</dt>
                      <dd className="mt-1 text-[16px] leading-[1.65] text-foreground/80">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <Heading id="codesign">3. Co-design and testing</Heading>
          <p className={body}>
            We turned our first design into three hypotheses and built them in the room with dividers, covered glass and foam fins. Neurodivergent students then rearranged the space with us. They picked the Nest to read and take calls, liked the round swivel chairs in the Hideout, and found the lights toward the security desk glaring.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {tested.map((t) => (
              <div key={t.h} className="rounded-lg border border-border p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{t.r}</p>
                <p className="mt-2 font-serif text-lg leading-snug text-foreground">{t.h}</p>
                <p className="mt-2 text-[15px] leading-[1.6] text-foreground/80">{t.n}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-10 font-serif text-2xl text-foreground">What feedback changed</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-[15px] leading-[1.6] text-foreground/80">
              <thead>
                <tr className="border-b border-border font-mono text-[11px] uppercase tracking-wider text-accent">
                  <th className="py-2 pr-4 font-normal">Who</th>
                  <th className="py-2 pr-4 font-normal">What we heard</th>
                  <th className="py-2 font-normal">What we changed</th>
                </tr>
              </thead>
              <tbody>
                {changes.map(([who, heard, changed]) => (
                  <tr key={heard} className="border-b border-border align-top">
                    <td className="py-3 pr-4 text-foreground">{who}</td>
                    <td className="py-3 pr-4">{heard}</td>
                    <td className="py-3">{changed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="px-6 pb-4">
        <div className="mx-auto max-w-5xl">
          <Heading id="final">4. Final design: the Treehouse</Heading>
          <p className={body}>
            Four zones run from social to alone: the Clubhouse for small groups by the entrance, the Den for working alone together, and the Hideout and the Nest for one or two. It comes in three budget versions, which you can <a href="#model" className="text-accent hover:underline">switch between in the model at the top</a>.
          </p>
          <figure className="mt-8">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-lg border border-border">
              <Image src="/images/greenhouse/final-birdseye.jpg" alt="Bird's-eye view of the final Treehouse design with four zones" width={1800} height={1800} className="h-auto w-full" />
            </div>
            <figcaption className="mt-2 text-center text-sm text-muted">The final design, high-cost version.</figcaption>
          </figure>
        </div>
      </div>
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <h3 className="font-serif text-2xl text-foreground">How I built the models</h3>
          <p className={body}>
            A floor plan cannot show a resident what a room feels like. I used LLM coding tools to build models where light, sound and people can be tried in a browser. AI wrote and revised code. The research and the design decisions stayed with our team. The models are not to scale, and the simulations are a way to discuss the design, not proof of how people will behave in it.
          </p>
        </div>
      </section>

      {deck.length > 0 && (
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-5xl">
            <Heading id="presentation">5. Final presentation</Heading>
            <p className={body}>Our team&apos;s deck, built from work with 6 neurodivergent students, 35 Gregory residents and more than 6 experts. Swipe or use the arrows.</p>
            <PageReader single title="Final presentation" pages={deck} />
          </div>
        </section>
      )}

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <Heading id="reflection">Open questions</Heading>
          <ul className="mt-5 list-disc space-y-3 pl-6 text-[18px] leading-[1.7] text-foreground/80">
            <li>Will students use a zone when others are already in the room? We tested one student at a time.</li>
            <li>Can the stored plants move outdoors? Facilities has to approve changes to common spaces.</li>
            <li>Could house funding cover the high version?</li>
            <li>How do we keep the room from running hot? We are still working it out with the house coordinator.</li>
            <li>What will the room be called? The RAs still have to vote on the name.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
