"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One rAF-driven layer for every ambient interaction, so components stay plain markup:
 *  [data-reveal]        fades up once when it enters view
 *  [data-stagger]       same, children follow one another 70ms apart (style --i)
 *  [data-parallax="k"]  drifts k * distance-from-centre, clamped to +-36px, wide screens only
 *  [data-magnetic]      leans toward a fine pointer, springs back on leave
 *  [data-cursor="Play"] the cursor ring grows into a labelled pill
 * Easter eggs: type "mosaic" for the grid x-ray (Esc to leave); click the logo five times.
 */
export function SiteEffects() {
  const pathname = usePathname();

  // Reveal + stagger. Re-run per route because new markup arrives.
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-in), [data-stagger]:not(.is-in)");
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) =>
      Array.from(parent.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(Math.min(i, 8)))),
    );
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Controlled parallax.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    if (!wide.matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!els.length) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > window.innerHeight + 100) continue;
        const k = Number(el.dataset.parallax) || 0;
        const y = Math.max(-36, Math.min(36, (r.top + r.height / 2 - mid) * k));
        el.style.translate = `0 ${y.toFixed(1)}px`;
      }
    };
    const onScroll = () => (raf ||= requestAnimationFrame(tick));
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      els.forEach((el) => (el.style.translate = ""));
    };
  }, [pathname]);

  // Magnetic buttons + context cursor (fine pointers only).
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    const ring = document.createElement("div");
    ring.className = "cursor";
    ring.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    ring.append(label);
    document.body.append(ring);

    let x = -100, y = -100, rx = x, ry = y, raf = 0;
    let magnet: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      ring.classList.add("is-live");
      if (!still && magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (y - (r.top + r.height / 2)) / (r.height / 2);
        magnet.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 5).toFixed(1)}px`;
      }
      raf ||= requestAnimationFrame(tick);
    };
    const tick = () => {
      // Critically damped follow: settles in ~250ms without overshoot.
      rx += (x - rx) * 0.28;
      ry += (y - ry) * 0.28;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const ctx = t?.closest<HTMLElement>("[data-cursor]");
      const link = t?.closest("a, button, label, summary, [role=tab]");
      const text = t?.closest("input, textarea, select");
      label.textContent = ctx?.dataset.cursor ?? "";
      ring.classList.toggle("has-label", !!ctx?.dataset.cursor);
      ring.classList.toggle("is-link", !!link && !ctx);
      ring.classList.toggle("is-hidden", !!text);

      const m = t?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) {
        if (magnet) magnet.style.translate = "";
        magnet = m;
      }
    };
    const onLeave = () => ring.classList.remove("is-live");
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      ring.remove();
    };
  }, []);

  // Easter eggs + a note for whoever opens the console.
  useEffect(() => {
    console.log(
      "%cMosaic Labs%c\nWhere data finds structure. Built in Ahmedabad.\nCurious how it is made? Type “mosaic” on the page.",
      "font: 600 16px serif; color: #4d111c",
      "font: 12px sans-serif; color: #4e5562",
    );

    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") document.documentElement.classList.remove("x-ray");
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea")) return;
      typed = (typed + e.key.toLowerCase()).slice(-6);
      if (typed === "mosaic") document.documentElement.classList.toggle("x-ray");
    };

    let clicks = 0, timer = 0;
    const onClick = (e: MouseEvent) => {
      const brand = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-brand]") : null;
      if (!brand) return;
      clicks++;
      clearTimeout(timer);
      timer = window.setTimeout(() => (clicks = 0), 900);
      if (clicks < 5) return;
      e.preventDefault();
      clicks = 0;
      brand.classList.remove("is-scattered");
      void brand.offsetWidth; // restart the animation
      brand.classList.add("is-scattered");
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
