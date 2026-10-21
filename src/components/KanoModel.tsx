// Kano model in its standard form (centered axes), with each quality type mapped to its disability approach.
const mono = "var(--font-mono, monospace)";

export default function KanoModel() {
  const cx = 380;
  const cy = 260;
  return (
    <figure className="mt-6 rounded-2xl border border-border bg-white/60 p-4 sm:p-6">
      <svg viewBox="0 0 1000 520" className="h-auto w-full" role="img" aria-label="Kano model: x-axis is degree of implementation, y-axis is customer satisfaction. Must-be quality maps to universal design, one-dimensional quality to assistive technology, attractive quality to service design.">
        <defs>
          <marker id="kano-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-foreground/60" />
          </marker>
        </defs>

        {/* axes, crossing at the center */}
        <line x1="40" y1={cy} x2="690" y2={cy} className="stroke-foreground/60" strokeWidth="1.5" markerEnd="url(#kano-arrow)" />
        <line x1={cx} y1="500" x2={cx} y2="16" className="stroke-foreground/60" strokeWidth="1.5" markerEnd="url(#kano-arrow)" />
        <text x={cx + 12} y="26" className="fill-foreground" fontSize="13" fontFamily={mono}>SATISFIED</text>
        <text x={cx + 12} y="512" className="fill-foreground" fontSize="13" fontFamily={mono}>DISSATISFIED</text>
        <text x="40" y={cy + 22} className="fill-foreground" fontSize="13" fontFamily={mono}>NOT IMPLEMENTED</text>
        <text x="676" y={cy - 10} textAnchor="end" className="fill-foreground" fontSize="13" fontFamily={mono}>FULLY IMPLEMENTED</text>
        <text x="46" y="26" className="fill-muted" fontSize="12" fontFamily={mono}>Y · customer satisfaction</text>
        <text x="46" y="44" className="fill-muted" fontSize="12" fontFamily={mono}>X · degree of implementation</text>

        {/* the layer that was missing */}
        <path d={`M${cx} ${cy - 4} C480 ${cy - 22} 570 ${cy - 100} 680 50 L680 ${cy} L${cx} ${cy} Z`} className="fill-accent/10" />

        {/* curves */}
        <path d="M110 478 C250 400 400 290 680 274" className="stroke-foreground/50" strokeWidth="3" fill="none" />
        <line x1="110" y1="400" x2="650" y2="120" className="stroke-foreground" strokeWidth="3" />
        <path d={`M60 ${cy - 3} C250 ${cy - 6} 470 ${cy - 30} 680 50`} className="stroke-accent" strokeWidth="3.5" fill="none" />

        {/* each curve and what it maps to */}
        <circle cx="680" cy="50" r="5" className="fill-accent" />
        <text x="712" y="44" className="fill-accent" fontSize="12" fontFamily={mono}>ATTRACTIVE QUALITY</text>
        <text x="712" y="72" className="fill-accent font-serif" fontSize="28">Service design</text>
        <text x="712" y="94" className="fill-muted" fontSize="14">Absent, nobody complains.</text>
        <text x="712" y="112" className="fill-muted" fontSize="14">Present, it delights.</text>

        <circle cx="650" cy="120" r="5" className="fill-foreground" />
        <text x="712" y="170" className="fill-muted" fontSize="12" fontFamily={mono}>ONE-DIMENSIONAL QUALITY</text>
        <text x="712" y="198" className="fill-foreground font-serif" fontSize="28">Assistive technology</text>
        <text x="712" y="220" className="fill-muted" fontSize="14">Satisfaction rises in step</text>
        <text x="712" y="238" className="fill-muted" fontSize="14">with performance.</text>

        <circle cx="680" cy="274" r="5" className="fill-foreground/60" />
        <text x="712" y="300" className="fill-muted" fontSize="12" fontFamily={mono}>MUST-BE QUALITY</text>
        <text x="712" y="328" className="fill-foreground font-serif" fontSize="28">Universal design</text>
        <text x="712" y="350" className="fill-muted" fontSize="14">Absent, dissatisfaction.</text>
        <text x="712" y="368" className="fill-muted" fontSize="14">Present, only back to zero.</text>

        <text x="70" y="120" className="fill-accent font-serif" fontSize="20" fontStyle="italic">The overlooked layer:</text>
        <text x="70" y="146" className="fill-accent font-serif" fontSize="20" fontStyle="italic">where a market gets built</text>
      </svg>
    </figure>
  );
}
