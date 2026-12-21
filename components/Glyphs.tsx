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
