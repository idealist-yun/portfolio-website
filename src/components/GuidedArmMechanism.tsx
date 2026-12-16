// Static explainer slide for the Guided Arm page: fin sequence, sensor map,
// data flow and session timeline. Schematic, not to scale.

const C = {
  ink: "#1d1b18",
  muted: "#6b655a",
  line: "#d8d0bc",
  accent: "#c8431f",
  navy: "#24386b",
  body: "#2b2a28",
  fin: "#bfe1e3",
  finEdge: "#5f9ea3",
  skin: "#e9c7a8",
  skinEdge: "#b98b66",
  servo: "#e0731f",
};

const T = { fontFamily: "var(--font-inter), system-ui, sans-serif" };

function Panel({
  n,
  title,
  note,
  children,
}: {
  n: string;
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-lg border border-border bg-white p-4 sm:p-5">
      <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
        {n} · {title}
      </p>
      <div className="mt-3">{children}</div>
      <p className="mt-3 text-[13px] leading-snug text-muted">{note}</p>
    </div>
  );
}

/* ---------- A: fin closing, as the firmware runs it ----------
   Cross-section looking down the forearm toward the pen (user's left on the left).
   Units are mm from the CAD: top plate top z = 37.5, arm seat top z = 57 (28 wide),
   fin 80 tall x 34 base, fin pad 36 mm up the contact face, wrist 63 x 48. */

const HX = 44; // hinge distance from the centre line
const HZ = 47; // hinge height
const WR = { cx: 0, cz: 81, rx: 31.5, rz: 24 };
const OPEN_LEAN = 16; // at 0 deg the contact walls lean 16 deg outward

function finPts(side: -1 | 1, deg: number) {
  // side -1 = left fin (screen left), 1 = right fin
  const phi = ((deg - OPEN_LEAN) * Math.PI) / 180; // lean toward the centre
  const dx = -side * Math.sin(phi);
  const dz = Math.cos(phi);
  const ox = side * Math.cos(phi);
  const oz = Math.sin(phi);
  const h = { x: side * HX, z: HZ };
  const at = (t: number) => ({ x: h.x + dx * t, z: h.z + dz * t });
  return { h, top: at(80), base: { x: h.x + ox * 34, z: h.z + oz * 34 }, pad: at(36), at, ox, oz };
}

function contactDeg(side: -1 | 1) {
  // close 1 degree per step until the fin pad is inside the wrist outline, then ease back 3
  for (let d = 0; d <= 90; d++) {
    const p = finPts(side, d).pad;
    const e = ((p.x - WR.cx) / WR.rx) ** 2 + ((p.z - WR.cz) / WR.rz) ** 2;
    if (e <= 1) return Math.max(0, d - 3);
  }
  return 87;
}
const LEFT_HOLD = contactDeg(-1);
const RIGHT_HOLD = contactDeg(1);

const Z = (z: number) => 130 - z; // mm height to svg y

function FinShape({ side, deg, padOn }: { side: -1 | 1; deg: number; padOn: boolean }) {
  const f = finPts(side, deg);
  const P = (q: { x: number; z: number }) => `${q.x},${Z(q.z)}`;
  const ribs = [16, 30, 44, 58].map((t) => {
    const a = f.at(t);
    const frac = 1 - (t + 10) / 80;
    const b = { x: f.h.x + f.ox * 34 * frac + (f.top.x - f.h.x) * ((t + 10) / 80), z: f.h.z + f.oz * 34 * frac + (f.top.z - f.h.z) * ((t + 10) / 80) };
    return <line key={t} x1={a.x} y1={Z(a.z)} x2={b.x} y2={Z(b.z)} stroke={C.finEdge} strokeWidth={0.9} />;
  });
  const p1 = f.at(30);
  const p2 = f.at(42);
  return (
    <g>
      <polygon points={`${P(f.h)} ${P(f.top)} ${P(f.base)}`} fill={C.fin} stroke={C.finEdge} strokeWidth={1.1} strokeLinejoin="round" />
      {ribs}
      <line x1={p1.x} y1={Z(p1.z)} x2={p2.x} y2={Z(p2.z)} stroke={padOn ? C.accent : "#b9b2a4"} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={f.h.x} cy={Z(f.h.z)} r={2.6} fill={C.servo} />
    </g>
  );
}

function FinFrame({ x, y, l, r, lPad, rPad, palm, n, title, sub }: { x: number; y: number; l: number; r: number; lPad: boolean; rPad: boolean; palm: boolean; n: number; title: string; sub: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform="translate(75 0)">
        <rect x={-68} y={Z(37.5)} width={136} height={6} rx={1.5} fill={C.body} />
        <rect x={-14} y={Z(57)} width={28} height={57 - 37.5} rx={2} fill="#4a4743" />
        <ellipse cx={WR.cx} cy={Z(WR.cz)} rx={WR.rx} ry={WR.rz} fill={C.skin} stroke={C.skinEdge} strokeWidth={1.1} />
        <rect x={-9} y={Z(58.5)} width={18} height={3} rx={1} fill={palm ? C.accent : "#b9b2a4"} />
        <FinShape side={-1} deg={l} padOn={lPad} />
        <FinShape side={1} deg={r} padOn={rPad} />
      </g>
      <circle cx={8} cy={8} r={7} fill={n === 4 ? C.accent : C.navy} />
      <text x={8} y={11.2} textAnchor="middle" fontSize={9} fontWeight={700} fill="#fff" style={T}>{n}</text>
      <text x={75} y={112} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.ink} style={T}>{title}</text>
      <text x={75} y={125} textAnchor="middle" fontSize={9} fill={C.muted} style={T}>{sub}</text>
    </g>
  );
}

function FinSequence() {
  return (
    <svg viewBox="0 0 310 268" className="h-auto w-full" role="img" aria-label="Fin closing sequence as the firmware runs it">
      <FinFrame x={0} y={0} n={1} l={0} r={0} lPad={false} rPad={false} palm title="Wrist presses the palm pad" sub="palm pad above 50 starts it" />
      <FinFrame x={158} y={0} n={2} l={Math.round(LEFT_HOLD / 2)} r={0} lPad={false} rPad={false} palm title="Left fin closes first" sub="1° per step, right fin waits" />
      <FinFrame x={0} y={136} n={3} l={LEFT_HOLD} r={Math.round(RIGHT_HOLD / 2)} lPad rPad={false} palm title="Left stops, right starts" sub="left pad above 100: back off 3°" />
      <FinFrame x={158} y={136} n={4} l={LEFT_HOLD} r={RIGHT_HOLD} lPad rPad palm title="Both hold: recording" sub="release button opens both" />
    </svg>
  );
}

/* ---------- B: sensor map, top view at true scale ----------
   mm from the CAD. x along the arm (pen end to the right), y up = user's left.
   Base plate 230 x 136, top plate 210 x 128, pen disc r 55 at x = 40,
   arm seat 40 x 28 at x = -45, fins 40 deep beside it,
   load posts on FSRs at (-88, 0) and (85, +-48). */

function Dot({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={-y} r={5.2} fill={C.accent} stroke="#fff" strokeWidth={1.3} />;
}

function Lbl({ x, y, tx, ty, name, pin, anchor = "start" }: { x: number; y: number; tx: number; ty: number; name: string; pin: string; anchor?: "start" | "end" | "middle" }) {
  const dx = anchor === "start" ? 2.5 : anchor === "end" ? -2.5 : 0;
  return (
    <g>
      <line x1={x} y1={-y} x2={tx} y2={ty} stroke={C.muted} strokeWidth={0.6} />
      <text x={tx + dx} y={ty + (ty < -y ? -2 : 8)} textAnchor={anchor} fontSize={7.6} fill={C.ink} style={T}>
        <tspan fontWeight={600}>{name}</tspan>
        <tspan fill={C.muted}> {pin}</tspan>
      </text>
    </g>
  );
}

function SensorMap() {
  return (
    <svg viewBox="-150 -112 290 226" className="h-auto w-full" role="img" aria-label="Top view of the device with the six force sensors at their CAD positions">
      {/* base plate and top plate */}
      <rect x={-120} y={-68} width={230} height={136} rx={3} fill="#e7e2d6" stroke={C.line} />
      <rect x={-110} y={-64} width={210} height={128} rx={3} fill="#cfd8e0" stroke="#9fb0bf" strokeWidth={0.8} opacity={0.75} />
      {/* pen disc and balls */}
      <circle cx={40} cy={0} r={55} fill="#b9c8d6" stroke="#8ea2b5" strokeWidth={0.8} />
      <circle cx={60} cy={-22} r={13} fill="#7cc08a" stroke="#4f9a5f" strokeWidth={0.8} />
      <circle cx={60} cy={22} r={13} fill="#7cc08a" stroke="#4f9a5f" strokeWidth={0.8} />
      {/* fins, servos, arm seat */}
      <rect x={-65} y={-62} width={40} height={20} rx={2} fill={C.fin} stroke={C.finEdge} />
      <rect x={-65} y={42} width={40} height={20} rx={2} fill={C.fin} stroke={C.finEdge} />
      <rect x={-87} y={-60} width={20} height={14} rx={1.5} fill={C.servo} />
      <rect x={-87} y={46} width={20} height={14} rx={1.5} fill={C.servo} />
      <rect x={-65} y={-14} width={40} height={28} rx={4} fill="#8b97a3" stroke="#6f7c88" strokeWidth={0.8} />
      {/* arm outline */}
      <path d="M -150 -27 L -70 -25 Q -40 -26 -22 -22 Q 0 -18 18 -26 Q 34 -30 44 -20 Q 50 -10 40 -2 L 30 6 Q 10 22 -22 22 Q -40 26 -70 25 L -150 27 Z" fill={C.skin} opacity={0.42} stroke={C.skinEdge} strokeWidth={0.7} />
      {/* fin pads on the inner faces */}
      <rect x={-51} y={-44.5} width={12} height={3} rx={1} fill={C.accent} />
      <rect x={-51} y={41.5} width={12} height={3} rx={1} fill={C.accent} />
      {/* sensors */}
      <Dot x={-88} y={0} />
      <Dot x={85} y={48} />
      <Dot x={85} y={-48} />
      <Dot x={-50} y={0} />
      <Lbl x={-45} y={43} tx={-45} ty={-86} name="Left fin pad" pin="A0" anchor="middle" />
      <Lbl x={-45} y={-43} tx={-45} ty={88} name="Right fin pad" pin="A2" anchor="middle" />
      <Lbl x={-88} y={0} tx={-140} ty={-40} name="Rear post" pin="A4" anchor="start" />
      <Lbl x={-50} y={0} tx={-10} ty={-86} name="Palm pad" pin="A6" anchor="start" />
      <Lbl x={85} y={48} tx={85} ty={-86} name="Left front post" pin="A5" anchor="middle" />
      <Lbl x={85} y={-48} tx={85} ty={88} name="Right front post" pin="A7" anchor="middle" />
      <text x={-140} y={-30} fontSize={6.6} fill={C.muted} style={T}>(forearm)</text>
      <text x={-143} y={108} fontSize={6.6} fill={C.muted} style={T}>arm enters here</text>
      <text x={136} y={108} textAnchor="end" fontSize={6.6} fill={C.muted} style={T}>pen end</text>
      {/* 50 mm scale bar */}
      <line x1={-20} y1={106} x2={30} y2={106} stroke={C.ink} strokeWidth={1} />
      <line x1={-20} y1={103} x2={-20} y2={109} stroke={C.ink} strokeWidth={1} />
      <line x1={30} y1={103} x2={30} y2={109} stroke={C.ink} strokeWidth={1} />
      <text x={5} y={102} textAnchor="middle" fontSize={6.6} fill={C.muted} style={T}>50 mm</text>
    </svg>
  );
}

/* ---------- C: data flow ---------- */

function Box({ x, y, w, h, title, sub, fill = "#fff", stroke = C.line, color = C.ink }: { x: number; y: number; w: number; h: number; title: string; sub?: string; fill?: string; stroke?: string; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={fill} stroke={stroke} strokeWidth={1.2} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={color} style={T}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize={9.5} fill={color === C.ink ? C.muted : color} opacity={0.85} style={T}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, label, lx, ly }: { d: string; label?: string; lx?: number; ly?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke={C.navy} strokeWidth={1.5} markerEnd="url(#ga-arr-n)" />
      {label && (
        <text x={lx} y={ly} textAnchor="middle" fontSize={9.5} fill={C.navy} style={T}>
          {label}
        </text>
      )}
    </g>
  );
}

function DataFlow() {
  return (
    <svg viewBox="0 0 400 240" className="h-auto w-full" role="img" aria-label="Data flow from sensors to the dashboard">
      <defs>
        <marker id="ga-arr-n" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={C.navy} />
        </marker>
      </defs>
      <Box x={6} y={30} w={108} h={44} title="6 force sensors" sub="analog, 0 to 1023" />
      <Box x={6} y={96} w={108} h={44} title="Release button" sub="digital pin D2" />
      <Box x={140} y={56} w={104} h={64} title="Arduino" sub="Nano 33 IoT" fill={C.navy} stroke={C.navy} color="#fff" />
      <Box x={140} y={170} w={104} h={44} title="2 servos" sub="fins, D9 / D10" />
      <Arrow d="M 114 52 L 138 74" />
      <Arrow d="M 114 118 L 138 102" />
      <Arrow d="M 192 120 L 192 168" />
      <Box x={284} y={18} w={104} h={40} title="USB cable" sub="serial" />
      <Box x={284} y={76} w={104} h={40} title="Board WiFi" sub="UDP, no router" />
      <Arrow d="M 244 76 L 282 42" />
      <Arrow d="M 244 94 L 282 96" />
      <Box x={284} y={140} w={104} h={40} title="Laptop receiver" sub="Python, logs CSV" />
      <Box x={284} y={196} w={104} h={40} title="Dashboard" sub="in the browser" fill={C.accent} stroke={C.accent} color="#fff" />
      <Arrow d="M 388 38 L 396 38 L 396 160 L 390 160" />
      <Arrow d="M 336 116 L 336 138" />
      <Arrow d="M 336 180 L 336 194" />
      <text x={200} y={146} textAnchor="start" fontSize={10.5} fontWeight={600} fill={C.navy} style={T}>20 packets / s</text>
      <text x={200} y={160} textAnchor="start" fontSize={9.5} fill={C.muted} style={T}>state + 6 values</text>
    </svg>
  );
}

/* ---------- D: session timeline ---------- */

function Timeline() {
  const steps = [
    { x: 36, t: "Palm pad", s: "pressed" },
    { x: 118, t: "Fins close", s: "servos turn in" },
    { x: 200, t: "Both closed", s: "recording on" },
    { x: 282, t: "Circle", s: "drawn clockwise" },
    { x: 364, t: "Release", s: "fins open" },
  ];
  return (
    <svg viewBox="0 0 400 240" className="h-auto w-full" role="img" aria-label="Session timeline">
      <line x1={36} y1={110} x2={364} y2={110} stroke={C.line} strokeWidth={3} strokeLinecap="round" />
      <rect x={200} y={104} width={164} height={12} rx={6} fill={C.accent} opacity={0.9} />
      <text x={282} y={92} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.accent} style={T}>recorded session</text>
      {steps.map((p, i) => (
        <g key={p.t}>
          <circle cx={p.x} cy={110} r={9} fill={i >= 2 ? C.accent : C.navy} stroke="#fff" strokeWidth={2} />
          <text x={p.x} y={114} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#fff" style={T}>{i + 1}</text>
          <text x={p.x} y={146} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink} style={T}>{p.t}</text>
          <text x={p.x} y={161} textAnchor="middle" fontSize={9.5} fill={C.muted} style={T}>{p.s}</text>
        </g>
      ))}
      <text x={30} y={40} fontSize={10.5} fill={C.muted} style={T}>About 15 to 20 seconds per circle.</text>
      <text x={30} y={56} fontSize={10.5} fill={C.muted} style={T}>After release, the dashboard compares the</text>
      <text x={30} y={70} fontSize={10.5} fill={C.muted} style={T}>session with the healthy baselines.</text>
      <rect x={200} y={186} width={164} height={30} rx={6} fill={C.accent} opacity={0.08} />
      <text x={282} y={205} textAnchor="middle" fontSize={10.5} fill={C.accent} style={T}>result: per-sensor range + path</text>
    </svg>
  );
}

export default function GuidedArmMechanism() {
  return (
    <figure className="rounded-xl border border-border bg-background/60 p-3 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Panel n="A" title="Fin closing, step by step" note="Seen down the forearm. The fins close one at a time so they never collide. Each fin checks its own pad between every degree and stops by itself. Pressure can only close them; a spasm cannot push them open.">
          <FinSequence />
        </Panel>
        <Panel n="B" title="Six force sensors, to scale" note="Top view drawn from the CAD coordinates. Three posts hold the top plate on three FSRs, so the rear post and the two front posts split the whole arm load. The palm pad sits on the arm seat, and each fin pad on a fin's inner face, 36 mm above its pivot.">
          <SensorMap />
        </Panel>
        <Panel n="C" title="Data flow" note="The board sends all six readings every 50 ms. If the laptop cannot join the board's WiFi, the same packets come over the USB cable.">
          <DataFlow />
        </Panel>
        <Panel n="D" title="One session" note="Only the part with both fins closed is recorded and compared, so setup and release movements stay out of the result.">
          <Timeline />
        </Panel>
      </div>
      <figcaption className="mt-3 px-1 text-sm text-muted">How the Guided Arm works. Schematic, not to scale.</figcaption>
    </figure>
  );
}
