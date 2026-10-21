// Sensory & social map of the Greenhouse area, redrawn from the course slide.
type Kind = "noise" | "smell" | "visual" | "crowd" | "hot" | "cold";

const COLOR: Record<Kind, string> = {
  noise: "#2f6fb3",
  smell: "#5d8a3a",
  visual: "#7b5ea7",
  crowd: "#1d1d1b",
  hot: "#c0392b",
  cold: "#2f6fb3",
};

const marks: [Kind, number, number][] = [
  ["noise", 458, 157], ["noise", 1015, 210], ["noise", 80, 288], ["noise", 1520, 272], ["noise", 1058, 352], ["noise", 1315, 370], ["noise", 92, 748], ["noise", 358, 828],
  ["smell", 1100, 287], ["smell", 135, 403], ["smell", 888, 500], ["smell", 697, 562], ["smell", 123, 617], ["smell", 354, 700],
  ["visual", 1285, 40], ["visual", 1290, 127], ["visual", 1071, 234], ["visual", 1473, 276], ["visual", 30, 985], ["visual", 881, 1005], ["visual", 1590, 985],
  ["crowd", 959, 322], ["crowd", 1242, 393], ["crowd", 989, 566], ["crowd", 1366, 640], ["crowd", 174, 671], ["crowd", 1099, 905],
  ["hot", 640, 574], ["hot", 1103, 556], ["hot", 1053, 850], ["cold", 139, 727], ["cold", 246, 862],
];

type Piece = "table" | "sofa" | "fixture" | "hvac" | "structure";
const STYLE: Record<Piece, { fill: string; stroke: string; text: string }> = {
  table: { fill: "#d8b98c", stroke: "#b08f60", text: "#5a4426" },
  sofa: { fill: "#d9a198", stroke: "#b87a70", text: "#5e2f29" },
  fixture: { fill: "#b7c7d0", stroke: "#8da2ae", text: "#2f4552" },
  hvac: { fill: "#cfdbe3", stroke: "#9db2bd", text: "#2f4552" },
  structure: { fill: "#6d8796", stroke: "#4f6876", text: "#ffffff" },
};

const furniture: { t: Piece; x: number; y: number; w: number; h: number; label?: string; r?: number }[] = [
  { t: "fixture", x: 224, y: 217, w: 66, h: 55, label: "Trash" }, { t: "fixture", x: 326, y: 217, w: 67, h: 53 }, { t: "fixture", x: 414, y: 217, w: 67, h: 53 },
  { t: "structure", x: 812, y: 160, w: 136, h: 54, label: "EV" }, { t: "structure", x: 948, y: 138, w: 220, h: 76, label: "Stairs" },
  { t: "structure", x: 1280, y: 328, w: 260, h: 118, label: "Guard" },
  { t: "fixture", x: 224, y: 446, w: 419, h: 61, label: "Sink" }, { t: "fixture", x: 643, y: 446, w: 92, h: 61, label: "Fridge" }, { t: "fixture", x: 737, y: 446, w: 65, h: 57 },
  { t: "table", x: 224, y: 578, w: 387, h: 97, label: "Table" }, { t: "fixture", x: 224, y: 717, w: 511, h: 79, label: "Hood, microwave and table" },
  { t: "hvac", x: 48, y: 755, w: 176, h: 41, label: "A/C" }, { t: "fixture", x: 700, y: 606, w: 35, h: 94 },
  { t: "table", x: 738, y: 628, w: 67, h: 34, label: "Table" }, { t: "fixture", x: 738, y: 760, w: 64, h: 35 },
  { t: "table", x: 1293, y: 503, w: 122, h: 117, label: "Table" }, { t: "table", x: 1293, y: 647, w: 122, h: 118, label: "Table" },
  { t: "hvac", x: 160, y: 797, w: 275, h: 39, label: "A/C" },
  { t: "sofa", x: 828, y: 916, w: 424, h: 58, label: "Sofa", r: 28 }, { t: "table", x: 511, y: 940, w: 121, h: 35, label: "Table" },
];
const rounds: { t: Piece; x: number; y: number; r: number; label?: string }[] = [
  { t: "sofa", x: 781, y: 712, r: 41, label: "Couch" }, { t: "sofa", x: 100, y: 836, r: 28 }, { t: "sofa", x: 100, y: 939, r: 28 },
  { t: "table", x: 154, y: 886, r: 20 }, { t: "sofa", x: 1405, y: 898, r: 41, label: "Couch" },
];
const plants: [number, number][] = [[480, 822], [709, 929], [758, 951], [1295, 949], [1489, 947]];

function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 4 C-20 -2 -22 -22 -4 -26 C-2 -14 -2 -6 0 4 Z" fill="#7fa878" />
      <path d="M0 4 C20 -2 22 -22 4 -26 C2 -14 2 -6 0 4 Z" fill="#6d9a66" />
      <path d="M0 4 C-4 -8 -2 -24 0 -32 C2 -24 4 -8 0 4 Z" fill="#8dbb85" />
      <path d="M-14 4 H14 L10 24 H-10 Z" fill="#c9a07a" stroke="#a97f5a" strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

function Icon({ kind, x, y }: { kind: Kind; x: number; y: number }) {
  const c = COLOR[kind];
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="21" fill="#fffdf7" stroke={c} strokeWidth="3" />
      <g stroke={c} fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {kind === "noise" && (<><circle r="3" fill={c} stroke="none" /><path d="M7 -7 Q13 0 7 7" /><path d="M-7 -7 Q-13 0 -7 7" /></>)}
        {kind === "smell" && (<><path d="M-8 9 q-4 -6 0 -9 q4 -4 0 -9" /><path d="M0 9 q-4 -6 0 -9 q4 -4 0 -9" /><path d="M8 9 q-4 -6 0 -9 q4 -4 0 -9" /></>)}
        {kind === "visual" && (<><path d="M-12 0 Q0 -11 12 0 Q0 11 -12 0 Z" /><circle r="3.5" fill={c} stroke="none" /></>)}
        {kind === "crowd" && (<><circle cx="-8" cy="-3" r="3.2" fill={c} stroke="none" /><path d="M-13 9 Q-8 1 -3 9" /><circle cx="8" cy="-3" r="3.2" fill={c} stroke="none" /><path d="M3 9 Q8 1 13 9" /><circle cx="0" cy="-8" r="3.6" fill={c} stroke="none" /><path d="M-5 5 Q0 -3 5 5" /></>)}
        {(kind === "hot" || kind === "cold") && (<><rect x="-3" y="-13" width="6" height="18" rx="3" /><circle cy="8" r="5" fill={c} stroke="none" /><path d={kind === "hot" ? "M0 6 V-4" : "M0 6 V4"} /></>)}
      </g>
    </g>
  );
}

const legend: { kind: Kind; label: string }[] = [
  { kind: "noise", label: "Noise" },
  { kind: "smell", label: "Smell" },
  { kind: "visual", label: "Visual" },
  { kind: "crowd", label: "Crowd" },
  { kind: "hot", label: "Warm" },
  { kind: "cold", label: "Cool" },
];

export default function SensoryPlan({ bare = false }: { bare?: boolean }) {
  const ink = "#1f4a5c";
  return (
    <figure>
      <div className={`overflow-hidden bg-[#fbf8f1] p-3 sm:p-5 ${bare ? "" : "rounded-lg border border-border"}`}>
        <svg viewBox="0 0 1620 1040" className="h-auto w-full" role="img" aria-label="Floor plan of the Greenhouse area marked with noise, smell, visual, crowd and temperature spots.">
          {/* zones */}
          <rect x="48" y="80" width="1120" height="137" fill="#fffdf7" stroke={ink} strokeWidth="2" />
          <rect x="1168" y="0" width="372" height="222" fill="#cfe6cf" stroke={ink} strokeWidth="2" />
          <rect x="48" y="217" width="1492" height="229" fill="#f6dfa8" stroke={ink} strokeWidth="2" />
          <rect x="48" y="446" width="687" height="310" fill="#f4d3c3" stroke={ink} strokeWidth="2" />
          <rect x="735" y="446" width="805" height="350" fill="#d4e6f0" stroke={ink} strokeWidth="2" />
          <rect x="435" y="796" width="1105" height="192" fill="#d4e6f0" stroke={ink} strokeWidth="2" />
          <rect x="48" y="796" width="387" height="192" fill="#e6f3f9" stroke={ink} strokeWidth="2" />
          {/* gate */}
          <rect x="1308" y="156" width="14" height="90" fill={ink} /><rect x="1440" y="156" width="14" height="90" fill={ink} /><rect x="1322" y="188" width="118" height="8" fill={ink} />
          {/* furniture */}
          {furniture.map((f, i) => (
            <g key={i}>
              <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={f.r ?? 8} fill={STYLE[f.t].fill} stroke={STYLE[f.t].stroke} strokeWidth="2" />
              {f.label && <text x={f.x + f.w / 2} y={f.y + f.h / 2 + 7} textAnchor="middle" fill={STYLE[f.t].text} fontSize={f.h < 50 ? 20 : 26}>{f.label}</text>}
            </g>
          ))}
          {rounds.map((c, i) => (
            <g key={i}>
              <circle cx={c.x} cy={c.y} r={c.r} fill={STYLE[c.t].fill} stroke={STYLE[c.t].stroke} strokeWidth="2" />
              {c.label && <text x={c.x} y={c.y + 7} textAnchor="middle" fill={STYLE[c.t].text} fontSize="22">{c.label}</text>}
            </g>
          ))}
          {plants.map(([x, y], i) => <Plant key={i} x={x} y={y} />)}
          {/* room names */}
          <g fill={ink} fontFamily="var(--font-serif, Georgia, serif)" fontSize="40" fontWeight="600">
            <text x="260" y="350">Aisle</text>
            <text x="78" y="560">Kitchen</text>
            <text x="1040" y="640">Social table</text>
            <text x="560" y="872">Greenhouse</text>
            <text x="262" y="905">Hidden</text><text x="262" y="950">space</text>
            <text x="280" y="140" fontSize="26" fontWeight="400">Downstairs</text>
          </g>
          <g fill={ink} fontSize="22" opacity="0.7">
            <text x="1380" y="40">Glass door</text><text x="1380" y="110">Glass door</text><text x="1355" y="170">Gate</text>
          </g>
          {/* markers */}
          {marks.map(([k, x, y], i) => <Icon key={i} kind={k} x={x} y={y} />)}
        </svg>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
          {legend.map((l) => (
            <li key={l.kind} className="flex items-center gap-2">
              <svg viewBox="-24 -24 48 48" className="h-7 w-7"><Icon kind={l.kind} x={0} y={0} /></svg>
              {l.label}
            </li>
          ))}
        </ul>
      </div>
      {!bare && <figcaption className="mt-2 text-sm text-muted">Floor plan with the five sensory and social layers: where it is loud, smelly, visually busy, crowded, warm or cool.</figcaption>}
    </figure>
  );
}
