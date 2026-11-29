"use client";

import { useEffect, useRef } from "react";
import { LOGO_VB, LOGO_VIEWBOX, PATHS } from "@/lib/logo";

// Where each tile sits when the data is still "in pieces": pushed out from the mark's centre and turned.
const cx = LOGO_VB.x + LOGO_VB.w / 2;
const cy = LOGO_VB.y + LOGO_VB.h / 2;
const SCATTER = PATHS.map((d, i) => {
  const nums = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const xs = nums.filter((_, k) => k % 2 === 0);
  const ys = nums.filter((_, k) => k % 2 === 1);
  const tx = (Math.min(...xs) + Math.max(...xs)) / 2 - cx;
  const ty = (Math.min(...ys) + Math.max(...ys)) / 2 - cy;
  const len = Math.hypot(tx, ty) || 1;
  const push = 70 + ((i * 37) % 5) * 22;
  return { dx: (tx / len) * push, dy: (ty / len) * push, rot: ((i * 53) % 34) - 17 };
});
// The amber tile is "your problem": the one piece that sets the structure. It joins last.
const PROBLEM = 1;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function pose(i: number, p: number) {
  const late = i === PROBLEM ? Math.max(0, (p - 0.15) / 0.85) : p;
  const e = ease(Math.min(1, late));
  const s = SCATTER[i];
  return {
    transform: `translate(${(s.dx * (1 - e)).toFixed(1)}px, ${(s.dy * (1 - e)).toFixed(1)}px) rotate(${(s.rot * (1 - e)).toFixed(2)}deg) scale(${(0.84 + 0.16 * e).toFixed(3)})`,
    fillOpacity: 0.1 + 0.9 * e * e,
  };
}

/** The nine logo tiles start scattered and assemble as the visitor scrolls the hero. */
export function HeroMosaic() {
  const root = useRef<HTMLDivElement>(null);
  const tiles = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const apply = (p: number) => {
      tiles.current.forEach((t, i) => {
        if (!t) return;
        const { transform, fillOpacity } = pose(i, p);
        t.style.transform = transform;
        t.style.fillOpacity = String(fillOpacity);
      });
      el.classList.toggle("is-whole", p > 0.97);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply(1);

    // Idle scatter: left alone for 45s, the data drifts back into pieces (over ~5s);
    // the next scroll, tap, key or mouse move pulls it together again (~0.8s).
    const IDLE_MS = 45_000;
    let raf = 0;
    let last = 0;
    let scatter = 0;
    let target = 0;
    let idle = 0;
    let woke = 0;
    const scrollP = () => Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55)));
    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      scatter = target > scatter ? Math.min(target, scatter + dt * 0.2) : Math.max(target, scatter - dt * 1.25);
      apply(scrollP() * (1 - ease(scatter)));
      raf = scatter !== target ? requestAnimationFrame(frame) : 0;
      if (!raf) last = 0;
    };
    const kick = () => (raf ||= requestAnimationFrame(frame));
    const arm = () => {
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        // Only worth doing while the hero is on screen and the tab is visible.
        if (document.hidden || window.scrollY > window.innerHeight * 0.8) return arm();
        target = 1;
        kick();
      }, IDLE_MS);
    };
    const wake = () => {
      const now = performance.now();
      if (target === 0 && now - woke < 1000) return; // pointer moves fire often; re-arm at most once a second
      woke = now;
      if (target) {
        target = 0;
        kick();
      }
      arm();
    };
    const onScroll = () => {
      wake();
      kick();
    };
    const events = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"] as const;

    kick();
    arm();
    window.addEventListener("scroll", onScroll, { passive: true });
    events.forEach((ev) => window.addEventListener(ev, wake, { passive: true }));
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      events.forEach((ev) => window.removeEventListener(ev, wake));
    };
  }, []);

  return (
    <div className="hero-mosaic" ref={root} data-cursor="Scroll">
      <svg viewBox={LOGO_VIEWBOX} role="img" aria-label="Nine scattered tiles that assemble into the Mosaic Labs mark">
        {PATHS.map((d, i) => {
          const { transform, fillOpacity } = pose(i, 0);
          return (
            <path
              key={d}
              d={d}
              ref={(n) => {
                tiles.current[i] = n;
              }}
              className={`hero-tile${i === PROBLEM ? " is-problem" : ""}`}
              style={{ transform, fillOpacity, "--i": i } as React.CSSProperties}
            />
          );
        })}
      </svg>
      <p className="hero-mosaic-caption" aria-hidden="true">
        <span className="when-scattered">Information, in pieces</span>
        <span className="when-whole">Data, with structure</span>
      </p>
    </div>
  );
}
