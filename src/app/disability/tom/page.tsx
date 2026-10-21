import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "TOM@Penn — Ian Lee" };

const stages = [
  {
    n: "01",
    title: "Rebuild the handover design",
    body: "We started by printing the design TOM handed over, to see for ourselves why earlier attempts stalled. Two problems showed up: the sliding was too loud, and the bearings sat loosely in the frame. Both come from the same cause, metal bearings rolling loosely in a metal channel.",
    images: [
      { src: "/images/tom/tom-9522-r.jpg", alt: "3D-printed Guided Hands handover design: handle ball on a shaft with two end mounts" },
      { src: "/images/tom/tom-9523-r.jpg", alt: "Holding the printed handover design to test the grip" },
    ],
  },
  {
    n: "02",
    title: "Redesign around the problems",
    body: "Our hypothesis: print the whole piece instead of assembling bearings. The metal ball-bearing channel is replaced by a V-slot rail with 3D-printed wheels, pressed against the rail by an eccentric nut, so there is no metal-on-metal contact and no play. Printing the frame also lets structure and shell become one part, so the device can look like something a child wants to use at school, not an obvious medical aid.",
    images: [
      { src: "/images/tom/tom-9521.jpg", alt: "Teammates discussing the redesign in front of the whiteboard" },
      { src: "/images/tom/tom-9514.jpg", alt: "Whiteboard sketch of the redesign: hypothesis, print whole pieces" },
      { src: "/images/tom/tom-9515.jpg", alt: "Whiteboard sketch of the handle and rail" },
    ],
  },
  {
    n: "03",
    title: "Build and iterate",
    body: "The current version is being printed and modeled in Onshape. The next steps are tuning the rail resistance and testing it with users.",
    images: [
      { src: "/images/tom/tom-9955-r.jpg", alt: "Current 3D-printed base plate with mounts and rail post" },
      { src: "/images/tom/tom-onshape.jpg", alt: "Onshape model of the base plate, rods and mounts" },
    ],
  },
];

export default function TomPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 [&_p]:max-w-none">
      <Link href="/disability" className="font-mono text-[11px] uppercase tracking-wider text-muted hover:text-accent">← Disability</Link>
      <div className="mt-6">
        <PageHeader wide eyebrow="TOM@Penn · 2026 – Present" title="Guided Hands: a writing aid for people with limited hand control" lede="A low-cost, open-source rebuild that turns large arm movements into precise pen control, for children and adults who cannot write by finger movement." />
      </div>

      <section className="space-y-12">
        <div>
          <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">The need</h2>
          <div className="mt-4 h-px w-10 bg-accent" />
          <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
            Some children and adults, for example with cerebral palsy or motor control disorders, cannot control their fingers well enough to write, draw or use a tablet. Guided Hands lets them move the whole arm while a sliding frame turns that motion into smooth movement of the pen.
          </p>
          <p className="mt-4 text-[18px] leading-[1.7] text-foreground/80">
            The original sells for about $849 (US) plus shipping, which puts it out of reach for many families and clinics. I took on the challenge of making an affordable version through Tikkun Olam Makers (TOM) at Penn, a community that builds open-source assistive devices together with the people who need them.
          </p>
          <figure className="mt-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-border bg-white">
              <Image src="/images/tom/guided-hands-original.jpg" alt="A child painting with the original Guided Hands: a wrist-braced hand on a handpiece that glides on two rods over the paper" fill sizes="(min-width: 1024px) 976px, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-muted">
              The original Guided Hands. Large arm movements slide the handpiece along two rods, and the pen follows. Image: <a href="https://www.imaginablesolutions.com/products/guided-hands%E2%84%A2" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">ImaginAble Solutions</a>.
            </figcaption>
          </figure>
        </div>
        <div>
          <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">Design for stages</h2>
          <div className="mt-4 h-px w-10 bg-accent" />
          <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">
            In occupational therapy, stability near the body comes before fine control at the hand. So the device should support in stages: guide the whole arm first, then help with the pen grip, then let the user write independently. Adjusting the rail&rsquo;s resistance can set each stage.
          </p>
          <p className="mt-4 text-[18px] leading-[1.7] text-foreground/80">
            Our hypothesis is that if this staged training works, it could also help non-disabled children learn a proper pencil grip, opening a home-use market beyond assistive devices. That is untested, and it follows the same logic as my Kano analysis: a need that starts with disability can become a want for everyone.
          </p>
        </div>
      </section>

      <div className="mt-16 space-y-16">
        {stages.map((s) => (
          <section key={s.n}>
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[12px] text-accent">{s.n}</span>
              <h2 className="font-serif text-2xl text-foreground">{s.title}</h2>
            </div>
            <p className="mt-3 text-[18px] leading-[1.7] text-foreground/80">{s.body}</p>
            <div className={`mt-6 grid items-center gap-4 ${s.images.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {s.images.map((im) => (
                <div key={im.src} className={`relative overflow-hidden ${/9521|onshape/.test(im.src) ? "aspect-[4/3]" : "aspect-[3/4]"} rounded-lg border border-border bg-white`}>
                  <Image src={im.src} alt={im.alt} fill sizes="(min-width: 640px) 480px, 100vw" className={im.src.includes("onshape") ? "object-contain p-2" : "object-cover"} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
