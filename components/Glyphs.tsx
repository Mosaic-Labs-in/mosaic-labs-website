/** Small line drawings for the four domains. Static; they move only when their row is hovered or focused. */
export function DomainGlyph({ kind }: { kind: "energy" | "voice" | "visual" | "docs" }) {
  return (
    <svg viewBox="0 0 64 64" className={`glyph glyph-${kind}`} aria-hidden="true">
      {kind === "energy" &&
        [14, 26, 20, 34, 28].map((h, i) => <rect key={i} className="g-bar" x={8 + i * 10} y={52 - h} width="6" height={h} style={{ "--i": i } as React.CSSProperties} />)}
      {kind === "voice" &&
        [8, 18, 30, 22, 36, 16, 26, 10, 6].map((h, i) => (
          <rect key={i} className="g-bar" x={6 + i * 6} y={32 - h / 2} width="3" height={h} rx="1.5" style={{ "--i": i } as React.CSSProperties} />
        ))}
      {kind === "visual" && (
        <>
          <rect x="6" y="10" width="52" height="40" className="g-line" />
          <path d="M6 42 L22 28 L32 36 L44 22 L58 36" className="g-line" />
          <rect x="36" y="16" width="16" height="14" className="g-box" />
        </>
      )}
      {kind === "docs" && (
        <>
          <path d="M14 6 H40 L52 18 V58 H14 Z" className="g-line" />
          {[24, 32, 40, 48].map((y, i) => (
            <line key={y} x1="21" x2={i === 3 ? 36 : 45} y1={y} y2={y} className="g-text" style={{ "--i": i } as React.CSSProperties} />
          ))}
        </>
      )}
    </svg>
  );
}

const BINS: [number, number, boolean][] = [
  [52, 46, true], [128, 46, false], [204, 46, true], [280, 102, true], [356, 102, false],
  [356, 182, true], [280, 214, true], [204, 214, false], [128, 158, true], [52, 158, true],
];

/** AMC waste collection: bins, segregation status and the planned route between them. */
export function RouteMap() {
  return (
    <figure className="route" data-reveal>
      <svg viewBox="0 0 408 260" role="img" aria-label="A street grid with ten bins and one optimised collection route linking them">
        <g className="route-streets">
          {[46, 102, 158, 214].map((y) => <line key={y} x1="20" x2="388" y1={y} y2={y} />)}
          {[52, 128, 204, 280, 356].map((x) => <line key={x} y1="20" y2="240" x1={x} x2={x} />)}
        </g>
        <path className="route-path" pathLength={1} d="M52 46 H204 V102 H356 V182 H280 V214 H128 V158 H52" />
        {BINS.map(([x, y, ok], i) => (
          <rect key={i} x={x - 7} y={y - 7} width="14" height="14" rx="2" className={ok ? "bin" : "bin bin-mixed"} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </svg>
      <figcaption className="route-key">
        <span><i className="key-bin"></i>Segregated at source</span>
        <span><i className="key-bin key-mixed"></i>Mixed waste</span>
        <span><i className="key-route"></i>Planned route</span>
      </figcaption>
    </figure>
  );
}
