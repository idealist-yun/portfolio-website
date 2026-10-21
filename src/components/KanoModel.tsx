// Kano model in its standard form (centered axes), with each quality type mapped to its disability approach.
const mono = "var(--font-mono, monospace)";

const labels = [
  { y: 62, dotX: 600, kind: "ATTRACTIVE", name: "Service design", desc: "Not expected, so it delights", accent: true },
  { y: 160, dotX: 560, kind: "ONE-DIMENSIONAL", name: "Assistive technology", desc: "More performance, more satisfaction", accent: false },
  { y: 282, dotX: 600, kind: "MUST-BE", name: "Universal design", desc: "Expected; its absence hurts", accent: false },
];

export default function KanoModel() {
  const cx = 310;
  const cy = 270;
  return (
    <figure className="mt-8 border-y border-border py-6">
      <svg viewBox="0 0 920 540" className="h-auto w-full" role="img" aria-label="Kano model: x-axis is degree of implementation, y-axis is customer satisfaction. Must-be quality maps to universal design, one-dimensional quality to assistive technology, attractive quality to service design.">
        <defs>
          <linearGradient id="kano-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" className="text-accent" stopOpacity="0.28" />
            <stop offset="1" stopColor="currentColor" className="text-accent" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* axes cross at the center */}
        <g className="stroke-foreground/45" strokeWidth="1.2" fill="none">
          <line x1="30" y1={cy} x2="610" y2={cy} />
          <line x1={cx} y1="26" x2={cx} y2="520" />
        </g>
        <g className="fill-foreground/70" fontSize="14" fontFamily={mono} letterSpacing="1.2">
          <text x={cx + 14} y="38">SATISFIED</text>
          <text x={cx + 14} y="526">DISSATISFIED</text>
          <text x="30" y={cy + 26}>NOT IMPLEMENTED</text>
          <text x="604" y={cy - 12} textAnchor="end">FULLY IMPLEMENTED</text>
        </g>

        {/* the layer that was missing */}
        <path d={`M${cx} ${cy - 5} C400 ${cy - 12} 500 ${cy - 100} 600 62 L600 ${cy} L${cx} ${cy} Z`} fill="url(#kano-fill)" />

        {/* curves */}
        <path d="M60 484 C200 410 380 296 600 282" className="stroke-foreground/45" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <line x1="60" y1="380" x2="560" y2="160" className="stroke-foreground" strokeWidth="2.5" strokeLinecap="round" />
        <path d={`M40 ${cy - 4} C230 ${cy - 8} 420 ${cy - 40} 600 62`} className="stroke-accent" strokeWidth="4.5" fill="none" strokeLinecap="round" />

        {/* labels at the end of each curve */}
        {labels.map((l) => (
          <g key={l.name}>
            <circle cx={l.dotX} cy={l.y} r="6" className={l.accent ? "fill-accent" : "fill-foreground"} />
            <line x1={l.dotX + 8} y1={l.y} x2="630" y2={l.y} className="stroke-foreground/30" strokeDasharray="2 4" />
            <text x="640" y={l.y - 20} className={l.accent ? "fill-accent" : "fill-foreground/60"} fontSize="13" fontFamily={mono} letterSpacing="1.4">{l.kind}</text>
            <text x="640" y={l.y + 10} className={`font-serif ${l.accent ? "fill-accent" : "fill-foreground"}`} fontSize="29">{l.name}</text>
            <text x="640" y={l.y + 34} className="fill-muted" fontSize="15">{l.desc}</text>
          </g>
        ))}

        <text x="40" y="110" className="fill-accent font-serif" fontSize="24" fontStyle="italic">The overlooked layer:</text>
        <text x="40" y="142" className="fill-accent font-serif" fontSize="24" fontStyle="italic">where a market gets built</text>
      </svg>
    </figure>
  );
}
