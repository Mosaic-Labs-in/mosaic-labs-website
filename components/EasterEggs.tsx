"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CONTACT_TO } from "@/lib/contact";

/**
 * Hidden extras, none of which get in the way of reading:
 *  - type "mosaic", or long-press the logo (phones): x-ray of the grid and rhythm the site is built on
 *  - type "json", or tap "View as JSON" in the x-ray bar: this page as structured data
 *  - click the logo five times: its tiles scatter and come back
 */
export function EasterEggs() {
  const pathname = usePathname();
  const [xray, setXray] = useState(false);
  const [json, setJson] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const jsonOpen = useRef(false);
  jsonOpen.current = json !== null;

  useEffect(() => {
    document.documentElement.classList.toggle("x-ray", xray);
  }, [xray]);
  useEffect(() => setJson(null), [pathname]);
  useEffect(() => {
    if (json) closeRef.current?.focus();
  }, [json]);

  useEffect(() => {
    console.log(
      "%cMosaic Labs%c\nWhere data finds structure. Built in Ahmedabad.\nTry typing “mosaic” or “json” on the page.",
      "font: 600 16px serif; color: #4d111c",
      "font: 12px sans-serif; color: #5a564e",
    );

    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return jsonOpen.current ? setJson(null) : setXray(false);
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable]")) return;
      typed = (typed + e.key.toLowerCase()).slice(-6);
      if (typed.endsWith("mosaic")) setXray((x) => !x);
      if (typed.endsWith("json")) {
        setCopied(false);
        setJson(pageAsJson());
      }
    };

    // Long-press the logo (about 0.8s) for x-ray: the phone way in.
    let press = 0;
    let start = { x: 0, y: 0 };
    let swallowClick = false;
    const brandOf = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>("[data-brand]") : null);
    const onDown = (e: PointerEvent) => {
      if (!brandOf(e.target)) return;
      start = { x: e.clientX, y: e.clientY };
      press = window.setTimeout(() => {
        swallowClick = true;
        navigator.vibrate?.(12);
        setXray((x) => !x);
      }, 800);
    };
    const cancel = () => clearTimeout(press);
    const onMove = (e: PointerEvent) => {
      if (press && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) cancel();
    };

    // Five quick clicks on the logo scatter its tiles.
    let clicks = 0;
    let clickTimer = 0;
    const onClick = (e: MouseEvent) => {
      const brand = brandOf(e.target);
      if (!brand) return;
      if (swallowClick) {
        swallowClick = false;
        e.preventDefault();
        return;
      }
      clicks++;
      clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => (clicks = 0), 900);
      if (clicks < 5) return;
      e.preventDefault();
      clicks = 0;
      brand.classList.remove("is-scattered");
      void brand.offsetWidth; // restart the animation
      brand.classList.add("is-scattered");
    };
    const onMenu = (e: Event) => brandOf(e.target) && e.preventDefault();

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerup", cancel);
    document.addEventListener("pointercancel", cancel);
    document.addEventListener("click", onClick, true);
    document.addEventListener("contextmenu", onMenu);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", cancel);
      document.removeEventListener("pointercancel", cancel);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("contextmenu", onMenu);
    };
  }, []);

  return (
    <>
      {xray && !json && (
        <div className="xray-bar" role="status">
          <span>x-ray: 8px rhythm, 5/7 grid, two warm accents on a cool page.</span>
          <button type="button" onClick={() => (setCopied(false), setJson(pageAsJson()))}>
            View as JSON
          </button>
          <button type="button" onClick={() => setXray(false)}>
            Close
          </button>
        </div>
      )}

      <div className={`sheet-overlay${json ? " is-open" : ""}`} onClick={(e) => e.target === e.currentTarget && setJson(null)} inert={!json}>
        <div className="sheet sheet-dark" role="dialog" aria-modal="true" aria-labelledby="json-title">
          <div className="sheet-grip" aria-hidden="true"></div>
          <button ref={closeRef} type="button" className="sheet-close" onClick={() => setJson(null)}>
            Close
          </button>
          <h2 className="sheet-title" id="json-title">
            This page, as data.
          </h2>
          <pre className="json-view">{json && highlight(json)}</pre>
          <p className="json-foot">This page, structured. Every value traceable.</p>
          <button
            type="button"
            className="btn btn-light"
            onClick={() => json && navigator.clipboard.writeText(json).then(() => setCopied(true))}
          >
            {copied ? "Copied" : "Copy JSON"}
          </button>
        </div>
      </div>
    </>
  );
}

const clean = (el: Element | null | undefined) => {
  if (!el) return "";
  const c = el.cloneNode(true) as Element;
  c.querySelectorAll("sup").forEach((s) => s.remove());
  return (c.textContent ?? "").replace(/\s+/g, " ").trim();
};

/** Reads what is on screen: headline, sections and every figure, each with its label. */
function pageAsJson() {
  const main = document.querySelector("main");
  const all = (sel: string) => Array.from(main?.querySelectorAll(sel) ?? []);
  const figures = [
    ...all(".figures > div").map((d) => ({ value: clean(d.querySelector("dd")), label: clean(d.querySelector("dt")) })),
    ...all(".results li").map((r) => ({ value: clean(r.querySelector(".result-value")), label: clean(r.querySelector(".result-label")) })),
    ...all(".ledger-row").map((r) => ({
      value: clean(r.querySelector(".ledger-value")),
      label: `${clean(r.querySelector(".ledger-status"))}, from ${clean(r.querySelector(".ledger-source"))}`,
    })),
  ];
  const data: Record<string, unknown> = {
    page: document.title,
    path: location.pathname,
    headline: clean(main?.querySelector("h1")),
    summary: clean(main?.querySelector("h1 ~ .lede, .launch-tagline, .lede")),
    sections: all("h2").map(clean).filter(Boolean),
  };
  if (figures.length) data.figures = figures;
  data.contact = CONTACT_TO;
  data.built_in = "Ahmedabad";
  return JSON.stringify(data, null, 2);
}

/** Minimal JSON colouring: keys amber, strings light, numbers burgundy-tint. */
function highlight(src: string) {
  const out: ReactNode[] = [];
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\b\d+(?:\.\d+)?\b)/g;
  let last = 0;
  for (let m = re.exec(src); m; m = re.exec(src)) {
    out.push(src.slice(last, m.index));
    if (m[1]) out.push(<span key={m.index} className={m[2] ? "j-key" : "j-str"}>{m[1]}</span>, m[2] ?? "");
    else out.push(<span key={m.index} className="j-num">{m[3]}</span>);
    last = re.lastIndex;
  }
  out.push(src.slice(last));
  return out;
}
