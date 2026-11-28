"use client";

import { useState } from "react";

/** Before/after: drag (or use arrow keys on) the handle to wipe from the scan to what DocPrep read. */
export function Compare({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="compare" data-cursor="Drag" style={{ "--pos": `${pos}%` } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={before} alt={`${alt}: the original scan`} className="compare-img" width={570} height={700} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`${alt}: the same page with every value DocPrep read boxed`} className="compare-img compare-after" width={570} height={700} />
      <span className="compare-line" aria-hidden="true"></span>
      <span className="compare-tag compare-tag-l" aria-hidden="true">Scan</span>
      <span className="compare-tag compare-tag-r" aria-hidden="true">Read</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="compare-range"
        aria-label="Compare the scan with what DocPrep read"
      />
    </figure>
  );
}
