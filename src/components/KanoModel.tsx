// Kano model redrawn, with each quality type mapped to its disability approach.
export default function KanoModel() {
  const cy = 220;
  return (
    <figure className="mt-6 rounded-2xl border border-border bg-white/60 p-4 sm:p-6">
      <svg viewBox="0 0 1000 460" className="h-auto w-full" role="img" aria-label="Kano model: Must-be quality maps to universal design, one-dimensional quality to assistive technology, attractive quality to service design.">
        {/* axes */}
        <line x1="90" y1={cy} x2="630" y2={cy} className="stroke-foreground/40" strokeWidth="1.5" />
        <line x1="90" y1="20" x2="90" y2="430" className="stroke-foreground/40" strokeWidth="1.5" />
        <text x="100" y="26" className="fill-muted" fontSize="12" fontFamily="var(--font-mono, monospace)">SATISFIED</text>
        <text x="100" y="448" className="fill-muted" fontSize="12" fontFamily="var(--font-mono, monospace)">DISSATISFIED</text>
        <text x="100" y={cy + 18} className="fill-muted" fontSize="12" fontFamily="var(--font-mono, monospace)">NOT FULFILLED</text>
        <text x="580" y={cy + 18} textAnchor="end" className="fill-muted" fontSize="12" fontFamily="var(--font-mono, monospace)">FULLY FULFILLED</text>

        {/* the space a market can fill */}
        <path d={`M90 ${cy} C300 ${cy - 6} 470 ${cy - 40} 620 50 L620 ${cy} Z`} className="fill-accent/10" />

        {/* curves */}
        <path d="M90 405 C230 300 400 248 620 236" className="stroke-foreground/50" strokeWidth="3" fill="none" />
        <line x1="90" y1="350" x2="620" y2="130" className="stroke-foreground" strokeWidth="3" />
        <path d={`M90 ${cy - 2} C300 ${cy - 8} 470 ${cy - 40} 620 50`} className="stroke-accent" strokeWidth="3.5" fill="none" />

        {/* what each curve is */}
        <circle cx="620" cy="50" r="5" className="fill-accent" />
        <text x="645" y="44" className="fill-accent" fontSize="12" fontFamily="var(--font-mono, monospace)">ATTRACTIVE</text>
        <text x="645" y="70" className="fill-accent font-serif" fontSize="26">Service design</text>
        <text x="645" y="92" className="fill-muted" fontSize="14">Delight nobody asked for</text>

        <circle cx="620" cy="130" r="5" className="fill-foreground" />
        <text x="645" y="124" className="fill-muted" fontSize="12" fontFamily="var(--font-mono, monospace)">ONE-DIMENSIONAL</text>
        <text x="645" y="150" className="fill-foreground font-serif" fontSize="26">Assistive technology</text>
        <text x="645" y="172" className="fill-muted" fontSize="14">More performance, more satisfaction</text>

        <circle cx="620" cy="236" r="5" className="fill-foreground/60" />
        <text x="645" y="230" className="fill-muted" fontSize="12" fontFamily="var(--font-mono, monospace)">MUST-BE</text>
        <text x="645" y="256" className="fill-foreground font-serif" fontSize="26">Universal design</text>
        <text x="645" y="278" className="fill-muted" fontSize="14">Missing it hurts; having it only</text>
        <text x="645" y="296" className="fill-muted" fontSize="14">brings you back to zero</text>

        <text x="120" y="76" className="fill-accent font-serif" fontSize="20" fontStyle="italic">The overlooked layer:</text>
        <text x="120" y="102" className="fill-accent font-serif" fontSize="20" fontStyle="italic">where a market gets built</text>
      </svg>
    </figure>
  );
}
