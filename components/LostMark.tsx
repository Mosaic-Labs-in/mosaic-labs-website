"use client";

import Link from "next/link";
import { useState } from "react";
import { LOGO_VIEWBOX, PATHS } from "@/lib/logo";

/** 404: one tile has fallen out of the mark. Tap or click it back into place; then the way home appears. */
export function LostMark() {
  const [placed, setPlaced] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`lost-mark${placed ? " is-placed" : ""}`}
        onClick={() => setPlaced(true)}
        aria-label={placed ? "The missing piece is back in place" : "Put the missing piece back"}
        data-cursor={placed ? undefined : "Fix it"}
      >
        <svg viewBox={LOGO_VIEWBOX} aria-hidden="true">
          {PATHS.map((d, i) => (
            <path key={d} d={d} className={i === 6 ? "lost-tile" : undefined} />
          ))}
        </svg>
      </button>
      <p className="lost-hint" aria-live="polite">
        {placed ? "Whole again. Everything else is where it should be." : "Tap the loose piece to put it back."}
      </p>
      <div className="actions">
        <Link href="/" className="btn btn-solid btn-lg" data-magnetic>
          Back to the start
        </Link>
        <Link href="/solutions" className="text-link">
          See our domains
        </Link>
      </div>
    </>
  );
}
