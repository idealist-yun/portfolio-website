import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Guided Arm — Ian Lee",
  description:
    "A wrist-holding gripper with six pressure sensors and a dashboard that shows where a person leans while drawing a circle. IPD 5000 final project.",
};

const G = "/guided-arm";

function H2({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="font-serif text-sm font-bold uppercase tracking-[0.16em] text-accent">{children}</h2>
      <div className="mt-4 h-px w-10 bg-accent" />
    </>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 text-[18px] leading-[1.7] text-foreground/80">{children}</p>;
}

function Photo({
  src,
  alt,
  w = 1200,
  h = 1600,
  caption,
  white,
}: {
  src: string;
  alt: string;
  w?: number;
  h?: number;
  caption?: string;
  white?: boolean;
}) {
  return (
    <figure>
      <div className={`overflow-hidden rounded-lg border border-border ${white ? "bg-white" : "bg-black/5"}`}>
        <Image src={src} alt={alt} width={w} height={h} className="h-auto w-full" />
      </div>
      {caption && <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}

function Clip({ src, poster, caption }: { src: string; poster: string; caption: string }) {
  return (
    <figure>
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        preload="none"
        className="aspect-[9/16] w-full rounded-lg border border-border bg-black object-cover"
      />
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export default function GuidedArmPage() {
  return (
    <div>
      <header className="px-6 pb-10 pt-12 sm:pt-16">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>IPD 5000 · Final project · Fall 2026</Eyebrow>
          <h1 className="mt-3 max-w-4xl text-balance font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            Guided Arm: a wrist support that shows where the arm leans while drawing
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-foreground/80">
            The device closes two soft fins around the wrist, and six pressure sensors under the forearm, wrist and palm record how weight moves while the person draws a circle. A dashboard compares that session with healthy baselines, so a therapist can see more than the line on the paper.
          </p>
        </div>
      </header>

      {/* Hero: demo video + finished device */}
      <section className="px-6 pb-14">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <figure>
            <video
              src={`${G}/v/clip_1743.mp4`}
              poster={`${G}/v/clip_1743.jpg`}
              autoPlay
              muted
              loop
              playsInline
              className="aspect-[9/16] w-full rounded-lg border border-border bg-black object-cover"
            />
            <figcaption className="mt-2 text-sm text-muted">Final demo, Dec 10. The fins close, the circle is drawn, and the dashboard fills in.</figcaption>
          </figure>
          <div className="flex flex-col gap-6">
            <Photo src={`${G}/img/product.jpg`} alt="The finished Guided Arm with a pencil in the pen holder and both silicone fins open" caption="The finished device. The pencil sits in a ball joint in the round pen plate, and the two silicone fins stand open until the palm pad is pressed." />
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl space-y-14">
          <div className="grid gap-8 border-y border-border py-8 sm:grid-cols-3">
            <div>
              <Eyebrow>Team</Eyebrow>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                Ian (Sangyun) Lee: mechanical design and fabrication.<br />
                Hannah Landau: electronics and firmware.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We split the work this way, and each of us stepped into the other side whenever one part got stuck.
              </p>
            </div>
            <div>
              <Eyebrow>Built with</Eyebrow>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                3D printed body and pen plate, fins cast in silicone from printed molds, laser-cut acrylic side panels, ball-transfer feet, Arduino Nano 33 IoT, two MG90D servos, six force sensors.
              </p>
            </div>
            <div>
              <Eyebrow>Outcome</Eyebrow>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                A working prototype and a live dashboard, demonstrated on Dec 10 with baselines from healthy volunteers. Clinical use has not been tested.
              </p>
            </div>
          </div>

          <div>
            <H2>The question</H2>
            <P>
              In handwriting and fine-motor rehab, a therapist sees the finished line and watches the hand. What is hard to see is how the arm is carried: whether the person leans on the forearm, presses the wrist into the table, or lets the palm take the weight while the pen moves. We wanted a device that holds the wrist steady enough to draw and also records where the pressure goes.
            </P>
          </div>

          <div>
            <H2>How a session works</H2>
            <ol className="mt-5 list-decimal space-y-3 pl-6 text-[18px] leading-[1.7] text-foreground/80">
              <li>The person rests the wrist on the device. Pressing the palm pad starts the servos, and the two fins fold in until they touch the wrist.</li>
              <li>With both fins closed, recording starts. The person draws the printed circle clockwise from the top.</li>
              <li>The release button opens the fins slowly and ends the session. The dashboard then shows the result against the healthy range.</li>
            </ol>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Photo src={`${G}/img/fins-open.jpg`} alt="A hand placed on the device with the fins still upright" caption="Hand in place, fins still open." />
              <Photo src={`${G}/img/session.jpg`} alt="Fins closed around the wrist while the circle is drawn, with the dashboard on a laptop behind" caption="Fins closed, circle in progress. The laptop behind shows the same session." />
            </div>
          </div>

          <div>
            <H2>Design and build</H2>
            <P>
              The body is a two-level printed frame on ball-transfer feet, so the whole device slides with the hand across the paper. The fins use a fin-ray shape: a stiff outer wall with thin ribs inside, so the inner face bends around the wrist instead of pinching it. We cast them in silicone from printed molds. Three of the six force sensors sit on posts under the forearm and the two sides of the wrist, one is the palm pad that starts the session, and one sits in each fin. Black acrylic panels close the sides and hide the wiring.
            </P>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Photo src={`${G}/img/cad-core.png`} w={1295} h={1000} white alt="Onshape model of the core mechanism with the fins, servos, pen plate and sensor posts" caption="Onshape model of the core mechanism: fins (green), servos (orange), pen plate and sensor posts." />
              <Photo src={`${G}/img/cad-molds.png`} w={1011} h={1000} white alt="Onshape model of the silicone molds for one fin and one pen ball" caption="Silicone molds for a fin and a pen ball, designed in the same Onshape document." />
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Photo src={`${G}/img/prototype-writing.jpg`} w={1600} h={1200} alt="An earlier open-frame prototype next to a sheet with test writing" caption="Dec 8 prototype without side panels, after the first writing tests." />
              <Photo src={`${G}/img/workshop-setup.jpg`} alt="The finished device, the dashboard on a laptop, and a test circle on paper in the workshop" caption="Final setup in the workshop: device, dashboard and a baseline circle." />
            </div>
          </div>

          <div>
            <H2>Testing clips</H2>
            <P>Short clips from the first full tests on Dec 8, before the side panels were added. Sound on.</P>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <Clip src={`${G}/v/clip_1709.mp4`} poster={`${G}/v/clip_1709.jpg`} caption="Hannah wiring the sensors on the open prototype." />
              <Clip src={`${G}/v/clip_1710.mp4`} poster={`${G}/v/clip_1710.jpg`} caption="Hannah walks through the fin closing sequence." />
              <Clip src={`${G}/v/clip_1712.mp4`} poster={`${G}/v/clip_1712.jpg`} caption="Walking through the setup, then a first drawing test." />
            </div>
          </div>

          <div id="dashboard" className="scroll-mt-24">
            <H2>The dashboard</H2>
            <P>
              The board streams all six sensors twenty times a second to a laptop, over its own WiFi network or a USB cable. A session runs from the moment both fins close until the release button. The dashboard then shows the total pressure, how much of it went to the forearm and each wrist side, a pressure-center path laid over the ideal circle, and where on a 3D hand the person pressed more or less than the healthy group.
            </P>
            <P>
              The path is a pressure-center path, not a pen trace. The device moves with the hand, so its sensors cannot see where the pen is. We fitted the path to five circles drawn by a healthy volunteer, and on circles left out of the fit its direction is off by about 40 degrees on average. It shows which part of the circle the weight shifted on, not the shape of the line.
            </P>
            <div className="mt-8 overflow-hidden rounded-lg border border-border bg-white">
              <iframe
                src={`${G}/dashboard/index.html`}
                title="Guided Arm dashboard, web demo"
                loading="lazy"
                className="h-[980px] w-full"
              />
            </div>
            <p className="mt-2 text-sm text-muted">
              The real dashboard, running in your browser. With no device attached, press “Replay recorded session” to play a 16-second right-hand session recorded at the Dec 10 demo. The six saved sessions are the healthy baselines.{" "}
              <a href={`${G}/dashboard/index.html`} target="_blank" rel="noopener noreferrer" className="text-accent underline">Open full screen</a>
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <Photo src={`${G}/img/baselines-right.jpg`} alt="Five paper circles drawn with the right hand for the healthy baseline" caption="Five right-hand baseline circles. The dots mark north, east, south and west." />
              <Photo src={`${G}/img/baseline-left.jpg`} alt="One left-hand baseline circle drawn by a second volunteer" caption="One left-hand baseline from a second volunteer." />
              <Photo src={`${G}/img/session-3.jpg`} alt="The dashboard result screen during the demo" caption="The result screen during the demo." />
            </div>
            <Photo src={`${G}/img/calibration_check.png`} w={1360} h={560} white alt="Calibration check comparing the old and new pressure-center paths on held-out circles" caption="Calibration check on held-out circles: the earlier formula (left) against the fitted one (right)." />
          </div>

          <div>
            <H2>What we learned</H2>
            <ul className="mt-5 list-disc space-y-3 pl-6 text-[18px] leading-[1.7] text-foreground/80">
              <li>The right wrist pad reads high all the time, because that fin folds first and pushes the wrist onto it. Comparing each pad against its own session average, instead of raw values, made the path move again.</li>
              <li>The fins close to their end stop every time. The fin pads read too low to stop the servos on contact, so the next version needs a firmer sensor mount or a current limit.</li>
              <li>Six baseline circles from two people is a demo, not a reference range. A real range needs more people and both hands.</li>
              <li>The laptop did not always join the board’s WiFi network, so we added a USB cable path that carries the same data. The final demo ran on the cable.</li>
            </ul>
          </div>

          <div>
            <H2>More from the process</H2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <Photo src={`${G}/img/session-2.jpg`} alt="Demo session seen from the side" />
              <Photo src={`${G}/img/session-4.jpg`} alt="Demo session with the dashboard on screen" />
              <div className="flex aspect-[3/4] items-center justify-center rounded-lg border-2 border-dashed border-foreground/20 p-6 text-center text-sm text-muted">
                Photos of earlier prototypes, print tests and the mold casting will be added here.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
