// Kano model in its standard form (centered axes), with each quality type mapped to its disability approach.
const mono = "var(--font-mono, monospace)";

const labels = [
  { dot: [445, 62], y: 52, kind: "ATTRACTIVE", name: "Service design", desc: "Not expected, so it delights", accent: true },
  { dot: [553, 98], y: 156, kind: "ONE-DIMENSIONAL", name: "Assistive technology", desc: "More performance, more satisfaction", accent: false },
  { dot: [594, 299], y: 299, kind: "MUST-BE", name: "Universal design", desc: "Expected; its absence hurts", accent: false },
];

// Curve geometry traced from Kano's original diagram (slope of the diagonal ~40deg,
// attractive nearly flat on the left and nearly vertical on the right, must-be mirrored below).
export default function KanoModel() {
  const cx = 330;
  const cy = 290;
  return (
    <figure className="mt-8 border-y border-border py-6">
      <svg viewBox="0 0 940 560" className="h-auto w-full" role="img" aria-label="Kano model: x-axis is degree of implementation, y-axis is customer satisfaction. Must-be quality maps to universal design, one-dimensional quality to assistive technology, attractive quality to service design.">
        <defs>
          <marker id="kano-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-foreground/60" />
          </marker>
        </defs>

        {/* axes cross at the center */}
        <g className="stroke-foreground/55" strokeWidth="1.3" fill="none">
          <line x1="59" y1={cy} x2="605" y2={cy} markerStart="url(#kano-arrow)" markerEnd="url(#kano-arrow)" />
          <line x1={cx} y1="540" x2={cx} y2="40" markerStart="url(#kano-arrow)" markerEnd="url(#kano-arrow)" />
        </g>
        <g className="fill-foreground/70" fontSize="14" fontFamily={mono} letterSpacing="1.2">
          <text x={cx + 16} y="38">SATISFIED</text>
          <text x={cx + 16} y="552">DISSATISFIED</text>
          <text x="59" y={cy + 28}>NOT IMPLEMENTED</text>
          <text x="596" y={cy - 14} textAnchor="end">FULLY IMPLEMENTED</text>
        </g>

        {/* the three curves */}
        <line x1="115" y1="471" x2="553" y2="98" className="stroke-foreground" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M127 477 C200 410 260 365 330 332 C400 305 500 300 594 299" className="stroke-foreground/45" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M88 285 C210 284 300 282 334 255 C370 226 392 150 445 62" className="stroke-accent" strokeWidth="4.5" fill="none" strokeLinecap="round" />

        {/* labels at the end of each curve */}
        {labels.map((l) => (
          <g key={l.name}>
            <circle cx={l.dot[0]} cy={l.dot[1]} r="6" className={l.accent ? "fill-accent" : "fill-foreground"} />
            <line x1={l.dot[0] + 8} y1={l.dot[1]} x2="636" y2={l.y} className="stroke-foreground/30" strokeDasharray="2 4" />
            <text x="646" y={l.y - 20} className={l.accent ? "fill-accent" : "fill-foreground/60"} fontSize="13" fontFamily={mono} letterSpacing="1.4">{l.kind}</text>
            <text x="646" y={l.y + 10} className={`font-serif ${l.accent ? "fill-accent" : "fill-foreground"}`} fontSize="29">{l.name}</text>
            <text x="646" y={l.y + 34} className="fill-muted" fontSize="15">{l.desc}</text>
          </g>
        ))}

        <text x="40" y="120" className="fill-accent font-serif" fontSize="24" fontStyle="italic">The overlooked layer:</text>
        <text x="40" y="152" className="fill-accent font-serif" fontSize="24" fontStyle="italic">where a market gets built</text>
      </svg>
    </figure>
  );
}
