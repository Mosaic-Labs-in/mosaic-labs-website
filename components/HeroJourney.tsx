"use client";

import { useEffect, useRef, useState } from "react";

/*
 * The hero shows what Mosaic Labs does, for any kind of data, driven by scroll:
 * six kinds of raw data arrive as a messy pile (collect), get cleaned (preprocess), get
 * annotated (label), a person judges an LLM's answers (human feedback), and everything is
 * packed into one documented dataset (deliver). Everything on screen is a pure function of
 * scroll progress p (0..1): frame(p).
 */

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Six cards in a 2 x 3 grid on a 400 x 500 stage.
const W = 168;
const H = 122;
const SLOTS: [number, number][] = [
  [24, 34],
  [208, 34],
  [24, 168],
  [208, 168],
  [24, 302],
  [208, 302],
];
// Where each card lies in the opening pile: offset from its slot, and a turn.
const PILE: [number, number, number][] = [
  [-10, 46, -11],
  [26, 70, 9],
  [34, -30, 7],
  [-30, 6, -8],
  [20, -60, 12],
  [-22, -36, -6],
];
const rowY = (i: number) => 128 + i * 38; // manifest rows: where the cards end up, as thumbnails
const THUMB = 0.2;

const NOISY = Array.from({ length: 28 }, (_, i) => 5 + ((i * 47) % 13) * 2.7);
const CLEAN = Array.from({ length: 28 }, (_, i) => 4 + 30 * Math.abs(Math.sin(i * 0.42)) * (0.55 + 0.45 * Math.sin(i * 0.19 + 0.6)));

const STEPS = [
  { name: "Collect", at: 0 },
  { name: "Preprocess", at: 0.2 },
  { name: "Label", at: 0.38 },
  { name: "Feedback", at: 0.56 },
  { name: "Deliver", at: 0.78 },
] as const;

const CAPTIONS = [
  "Collect: speech, images, documents, text, sensor logs and video, gathered with consent.",
  "Preprocess: de-noised, de-duplicated, straightened, gaps flagged, private details masked.",
  "Label: transcripts, boxes, fields, intents and anomalies, checked by a second reviewer.",
  "Human feedback: people compare an LLM's answers, rate them and flag what is made up.",
  "Deliver: one custom dataset from real data, documented, in your format.",
];

const SERVICES = [
  ["svc-collection", "Collection"],
  ["svc-annotation", "Labelling"],
  ["svc-preprocessing", "Preprocessing"],
  ["svc-feedback", "LLM feedback"],
  ["svc-datasets", "Custom datasets"],
] as const;

const MANIFEST = [
  ["speech/", "transcribed, speaker-tagged"],
  ["images/", "boxed and classed"],
  ["documents/", "fields extracted"],
  ["text/", "intents labelled, PII masked"],
  ["sensors/", "cleaned, anomalies flagged"],
  ["video/", "people tracked"],
  ["preferences/", "answer pairs ranked by people"],
] as const;

// Parts that start hidden are out of layout until they first appear.
const HIDDEN = { opacity: 0, display: "none" } as const;

const pose = (x: number, y: number, r: number, s: number) =>
  `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)}) rotate(${r.toFixed(2)} ${W / 2} ${H / 2})`;

function frame(p: number) {
  const panelIn = seg(p, 0.56, 0.62);
  const panelOut = seg(p, 0.76, 0.8);
  const dim = panelIn * (1 - panelOut);
  const settle = (i: number) => seg(p, 0.03 + i * 0.016, 0.17 + i * 0.01);
  const cards = SLOTS.map(([x, y], i) => {
    const a = settle(i);
    const d = seg(p, 0.8 + i * 0.012, 0.87 + i * 0.012);
    const [dx, dy, r] = PILE[i];
    // Scale only while shrinking: scaling SVG text makes Chrome re-shape it every frame.
    const s = Math.pow(THUMB, d);
    return {
      thumb: d > 0,
      t: pose(lerp(x + dx * (1 - a), 60 - (THUMB * W) / 2, d), lerp(y + dy * (1 - a), rowY(i) - 4 - (THUMB * H) / 2, d), r * (1 - a), s),
      op: 1 - 0.85 * dim,
    };
  });
  const a1 = settle(1);
  const gone = seg(p, 0.28, 0.34);
  return {
    cards,
    dup: { t: pose(SLOTS[1][0] + lerp(-44, 12, a1), SLOTS[1][1] + lerp(150, 12, a1), -14 * (1 - a1), 1), op: 1 - gone },
    dupStamp: seg(p, 0.22, 0.27),
    clean: seg(p, 0.21, 0.35),
    label: SLOTS.map((_, i) => seg(p, 0.38 + i * 0.025, 0.45 + i * 0.025)),
    panel: {
      // slides up over the cards; no scale, so its text is shaped once
      t: `translate(0 ${lerp(28, 0, panelIn).toFixed(1)})`,
      op: panelIn * (1 - panelOut),
    },
    fbA: seg(p, 0.6, 0.64),
    fbB: seg(p, 0.63, 0.67),
    fbFlag: seg(p, 0.66, 0.69),
    fbPick: seg(p, 0.69, 0.72),
    stars: seg(p, 0.71, 0.75),
    manifest: seg(p, 0.83, 0.89),
    formats: seg(p, 0.91, 0.95),
    chips: seg(p, 0.95, 1),
    step: STEPS.filter((s) => p >= s.at).length - 1,
  };
}

type Node = SVGElement | HTMLElement;
type Reg = (k: string) => (n: Node | null) => void;

/** One raw card's contents. data-raw parts fade on cleaning, data-clean parts appear, data-label parts are the annotations. */
function CardBody({ i, reg, waves }: { i: number; reg: Reg; waves: React.RefObject<(SVGRectElement | null)[]> }) {
  const head = (a: string, b: string) => (
    <text x="12" y="18" fontSize="11">
      <tspan fontWeight="600">{a}</tspan>
      <tspan className="j-muted"> · {b}</tspan>
    </text>
  );
  const tag = (x: number, y: number, w: number, label: string) => (
    <g data-label={i} style={HIDDEN}>
      <rect className="j-tag" x={x} y={y} width={w} height="15" rx="7.5" />
      <text className="j-amber-ink" x={x + w / 2} y={y + 10.6} fontSize="8.4" fontWeight="600" textAnchor="middle">
        {label}
      </text>
    </g>
  );
  switch (i) {
    case 0:
      return (
        <>
          {head("Speech", "Hindi, English")}
          {NOISY.map((h, k) => (
            <rect
              key={k}
              ref={(n) => {
                waves.current[k] = n;
              }}
              className="j-wave"
              x={12 + k * 5.3}
              y={58 - h / 2}
              width="3"
              height={h}
              rx="1.5"
            />
          ))}
          {[20, 54, 96, 130, 148, 70].map((x, k) => (
            <circle key={k} data-raw="" className="j-dot" cx={x} cy={k % 2 ? 32 : 84} r="1.6" />
          ))}
          <g data-label={i} style={HIDDEN}>
            <line className="j-seg-a" x1="12" x2="80" y1="84" y2="84" />
            <line className="j-seg-b" x1="88" x2="156" y1="84" y2="84" />
            <text x="12" y="104" fontSize="8.6">
              <tspan className="j-amber-ink" fontWeight="700">A </tspan>“Bill kitna hai?”
            </text>
            <text x="92" y="104" fontSize="8.6">
              <tspan className="j-burgundy" fontWeight="700">B </tspan>“Teen hazaar.”
            </text>
          </g>
        </>
      );
    case 1:
      return (
        <>
          {head("Images", "drone survey")}
          <g filter="url(#j-blur)">
            <rect className="j-photo" x="12" y="26" width="144" height="84" rx="4" />
            <polygon className="j-road" points="44,110 80,32 88,32 124,110" />
            <line className="j-lane" x1="84" x2="84" y1="42" y2="106" />
            <ellipse className="j-ink-fill" cx="94" cy="88" rx="9" ry="4" />
          </g>
          <rect data-raw="0.3" className="j-ink-fill" x="12" y="26" width="144" height="84" rx="4" style={{ opacity: 0.3 }} />
          <g data-label={i} style={HIDDEN}>
            <rect className="j-box" x="81" y="80" width="26" height="16" />
          </g>
          {tag(62, 60, 64, "pothole · 0.94")}
        </>
      );
    case 2:
      return (
        <>
          {head("Documents", "scans, forms")}
          <g ref={reg("doc")} transform="rotate(-7 84 68)">
            <rect className="j-sheet" x="22" y="26" width="124" height="88" rx="3" />
            {[36, 44, 52].map((y, k) => (
              <rect key={y} className="j-bar" x="32" y={y} width={[90, 70, 80][k]} height="3.5" rx="1.75" />
            ))}
            <text className="j-muted" x="32" y="72" fontSize="8">
              Name
            </text>
            <rect className="j-bar-dark" x="76" y="67" width="56" height="5" rx="2" />
            <text className="j-muted" x="32" y="94" fontSize="8">
              Total
            </text>
            <rect className="j-bar-dark" x="96" y="89" width="36" height="5" rx="2" />
          </g>
          <g data-label={i} style={HIDDEN}>
            <rect className="j-box" x="73" y="63" width="62" height="13" />
            <rect className="j-box" x="93" y="85" width="42" height="13" />
          </g>
          {tag(26, 101, 56, "field: total")}
        </>
      );
    case 3:
      return (
        <>
          {head("Text", "support chats")}
          <rect className="j-bubble" x="12" y="26" width="144" height="52" rx="10" />
          <text x="22" y="42" fontSize="9">
            My order never arrived,
          </text>
          <text x="22" y="55" fontSize="9">
            refund please. Call me on
          </text>
          <text data-raw="" className="j-mono" x="22" y="69" fontSize="9">
            98250 41234
          </text>
          <g data-clean="" style={HIDDEN}>
            <rect className="j-night" x="20" y="60" width="46" height="12" rx="3" />
            <text className="j-mono j-on-dark" x="43" y="69" fontSize="8" textAnchor="middle">
              [phone]
            </text>
          </g>
          {tag(12, 88, 82, "intent: refund")}
          {tag(98, 88, 58, "tone: upset")}
        </>
      );
    case 4:
      return (
        <>
          {head("Sensors", "meter logs")}
          <polyline className="j-plot" points="12,86 24,82 36,84 48,76 60,78" />
          <polyline className="j-plot" points="90,72 102,68 114,32 126,70 138,64 150,66 156,62" />
          <line data-clean="" className="j-plot-dash" x1="60" x2="90" y1="78" y2="72" style={HIDDEN} />
          <text data-clean="" className="j-muted" x="44" y="100" fontSize="8" style={HIDDEN}>
            gap filled, flagged
          </text>
          <g data-label={i} style={HIDDEN}>
            <circle className="j-ring" cx="114" cy="32" r="7" />
          </g>
          {tag(122, 26, 40, "spike")}
        </>
      );
    default:
      return (
        <>
          {head("Video", "street cameras")}
          {[12, 62, 112].map((x, k) => (
            <g key={x}>
              <rect className="j-photo" x={x} y="28" width="44" height="44" rx="3" />
              <circle className="j-person" cx={x + 12 + k * 9} cy="43" r="3.6" />
              <rect className="j-person" x={x + 9 + k * 9} y="48" width="6.5" height="14" rx="2" />
              <g data-label={i} style={HIDDEN}>
                <rect className="j-box" x={x + 5 + k * 9} y="36" width="14" height="29" />
              </g>
            </g>
          ))}
          <text data-clean="" className="j-muted" x="12" y="86" fontSize="8" style={HIDDEN}>
            1 frame per second, faces blurred
          </text>
          {tag(12, 94, 60, "person #3")}
        </>
      );
  }
}

/** Hero: the copy, and beside it what we do to data, scrubbed by scroll. */
export function HeroJourney({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const R = useRef<Record<string, Node>>({});
  const cards = useRef<(Node | null)[]>([]);
  const waves = useRef<(SVGRectElement | null)[]>([]);
  const stars = useRef<(Node | null)[]>([]);
  const go = useRef<(p: number) => void>(() => {});
  const [step, setStep] = useState(0);
  const reg: Reg = (k) => (n) => {
    if (n) R.current[k] = n;
  };
  const f0 = frame(0);

  useEffect(() => {
    const q = R.current;
    const t = track.current!;
    const st = stage.current!;
    const all = (sel: string) => Array.from(svg.current!.querySelectorAll<SVGElement>(sel));
    const raws = all("[data-raw]");
    const cleans = all("[data-clean]");
    const labels = all("[data-label]");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shown = -1;

    // Write only what changed: any SVG attribute write makes Chrome lay out the whole drawing again,
    // and hidden parts get display:none so their text drops out of that layout.
    const seen = new WeakMap<Node, Record<string, string>>();
    const set = (n: Node | null | undefined, k: string, v: string) => {
      if (!n) return;
      const m = seen.get(n) ?? {};
      if (m[k] === v) return;
      m[k] = v;
      seen.set(n, m);
      if (k === "opacity" || k === "display") n.style[k] = v;
      else n.setAttribute(k, v);
    };
    const op = (n: Node | null | undefined, v: number) => {
      set(n, "opacity", v.toFixed(3));
      if (n !== q.chips) set(n, "display", v < 0.002 ? "none" : "");
    };
    const paint = (p: number) => {
      const f = frame(p);
      f.cards.forEach((c, i) => {
        const n = cards.current[i];
        set(n, "transform", c.t);
        n?.classList.toggle("j-thumb", c.thumb); // thumbnails drop their (unreadable) text
        op(n, c.op);
      });
      set(q.dup, "transform", f.dup.t);
      op(q.dup, f.dup.op);
      op(q.dupStamp, f.dupStamp);
      raws.forEach((n) => op(n, (Number(n.dataset.raw) || 1) * (1 - f.clean)));
      cleans.forEach((n) => op(n, f.clean));
      labels.forEach((n) => op(n, f.label[Number(n.dataset.label)]));
      waves.current.forEach((n, k) => {
        const h = lerp(NOISY[k], CLEAN[k], f.clean);
        set(n, "y", (58 - h / 2).toFixed(1));
        set(n, "height", h.toFixed(1));
      });
      set(q.blur, "stdDeviation", (2.4 * (1 - f.clean)).toFixed(2));
      set(q.doc, "transform", `rotate(${(-7 * (1 - f.clean)).toFixed(2)} 84 68)`);
      set(q.panel, "transform", f.panel.t);
      op(q.panel, f.panel.op);
      op(q.fbA, f.fbA);
      op(q.fbB, f.fbB);
      op(q.fbFlag, f.fbFlag);
      op(q.fbPick, f.fbPick);
      q.fbBox.classList.toggle("is-picked", f.fbPick > 0.5);
      stars.current.forEach((n, k) => n?.classList.toggle("is-on", f.stars * 4 > k + 0.5));
      op(q.manifest, f.manifest);
      op(q.formats, f.formats);
      op(q.chips, f.chips);
      q.chips.toggleAttribute("inert", f.chips < 0.5);
      if (f.step !== shown) setStep((shown = f.step));
    };

    const geo = () => {
      const r = t.getBoundingClientRect();
      return { r, top: parseFloat(getComputedStyle(st).top) || 0, run: r.height - st.offsetHeight };
    };
    let last = -1;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const { r, top, run } = geo();
      if (r.bottom < 0 || r.top > window.innerHeight) return; // off screen: nothing to draw
      const p = run > 0 ? clamp((top - r.top) / run) : 1;
      if (Math.abs(p - last) > 1e-4) paint((last = p));
    };
    const request = () => {
      raf ||= requestAnimationFrame(tick);
    };
    // A step jumps to its part of the story: by scrolling, or (reduced motion) by drawing it at once.
    go.current = (p) => {
      if (still) return paint(p);
      const { r, top, run } = geo();
      window.scrollTo({ top: r.top + window.scrollY - top + p * run, behavior: "smooth" });
    };

    if (still) return paint(1);
    tick();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section className="journey" id="top" aria-label="Introduction">
      <div className="container journey-grid">
        <div className="journey-copy">{children}</div>

        <div className="journey-track" ref={track}>
          <div className="journey-stage" ref={stage}>
            <a className="journey-skip" href="#services">
              Skip to services
            </a>
            <svg ref={svg} className="journey-svg" viewBox="0 0 400 500" role="img" aria-labelledby="journey-desc">
              <defs>
                <filter id="j-blur" x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur ref={reg("blur")} stdDeviation="2.4" />
                </filter>
              </defs>

              {/* Deliver: the dataset the cards end up in */}
              <g ref={reg("manifest")} style={HIDDEN}>
                <rect className="j-card j-raised" x="24" y="56" width="352" height="372" rx="14" />
                <text x="44" y="88" fontSize="15">
                  <tspan className="j-mono" fontWeight="600">
                    your_dataset/
                  </tspan>
                </text>
                <text className="j-muted" x="356" y="88" fontSize="10" textAnchor="end">
                  example delivery
                </text>
                <line className="j-rule" x1="40" x2="360" y1="102" y2="102" />
                {MANIFEST.map(([name, detail], i) => (
                  <g key={name}>
                    {i === 6 && (
                      <g>
                        <rect className="j-sheet" x="43" y={rowY(i) - 16} width="34" height="24" rx="3" />
                        <text className="j-mono j-burgundy" x="60" y={rowY(i)} fontSize="8.5" textAnchor="middle">
                          A›B
                        </text>
                      </g>
                    )}
                    <text className="j-mono" x="92" y={rowY(i) - 4} fontSize="12" fontWeight="500">
                      {name}
                    </text>
                    <text className="j-muted" x="92" y={rowY(i) + 10} fontSize="10">
                      {detail}
                    </text>
                  </g>
                ))}
                <line className="j-rule" x1="40" x2="360" y1="392" y2="392" />
                <text className="j-mono j-muted" x="44" y="414" fontSize="10">
                  datasheet.md · consent.csv · qa_report
                </text>
              </g>

              {/* A second copy of the drone photo, caught as a duplicate and dropped */}
              <g ref={reg("dup")} transform={f0.dup.t}>
                <rect className="j-card" x="0" y="0" width={W} height={H} rx="10" />
                <text x="12" y="18" fontSize="11">
                  <tspan fontWeight="600">Images</tspan>
                  <tspan className="j-muted"> · drone survey</tspan>
                </text>
                <rect className="j-photo" x="12" y="26" width="144" height="84" rx="4" />
                <polygon className="j-road" points="44,110 80,32 88,32 124,110" />
                <g ref={reg("dupStamp")} style={HIDDEN}>
                  <rect className="j-tag" x="36" y="56" width="96" height="22" rx="5" />
                  <text className="j-amber-ink" x="84" y="71" fontSize="10.5" fontWeight="700" textAnchor="middle">
                    DUPLICATE
                  </text>
                </g>
              </g>

              {SLOTS.map((_, i) => (
                <g
                  key={i}
                  ref={(n) => {
                    cards.current[i] = n;
                  }}
                  transform={f0.cards[i].t}
                >
                  <rect className="j-card" x="0" y="0" width={W} height={H} rx="10" />
                  <CardBody i={i} reg={reg} waves={waves} />
                </g>
              ))}

              {/* Human feedback: a person judging an LLM */}
              <g ref={reg("panel")} style={HIDDEN} transform={f0.panel.t}>
                <rect className="j-card j-raised" x="16" y="44" width="368" height="330" rx="14" />
                <text className="j-muted" x="36" y="72" fontSize="10.5">
                  Human feedback · LLM evaluation
                </text>
                <text className="j-muted" x="36" y="98" fontSize="10">
                  Prompt
                </text>
                <text x="36" y="115" fontSize="12.5" fontWeight="500">
                  Summarise the customer&apos;s message.
                </text>
                <g ref={reg("fbA")} style={HIDDEN}>
                  <rect className="j-answer" x="36" y="128" width="328" height="72" rx="9" />
                  <text className="j-muted" x="50" y="148" fontSize="10">
                    Answer A
                  </text>
                  <text x="50" y="168" fontSize="11.5">
                    Wants a refund for a damaged order.
                  </text>
                  <g ref={reg("fbFlag")} style={HIDDEN}>
                    <rect className="j-tag" x="50" y="178" width="186" height="15" rx="7.5" />
                    <text className="j-amber-ink" x="143" y="188.6" fontSize="8.6" fontWeight="600" textAnchor="middle">
                      ✗ made up: “damaged” is not in the message
                    </text>
                  </g>
                </g>
                <g ref={reg("fbB")} style={HIDDEN}>
                  <rect ref={reg("fbBox")} className="j-answer" x="36" y="212" width="328" height="64" rx="9" />
                  <text className="j-muted" x="50" y="232" fontSize="10">
                    Answer B
                  </text>
                  <text x="50" y="254" fontSize="11.5">
                    Order never arrived; wants a refund.
                  </text>
                  <g ref={reg("fbPick")} style={HIDDEN}>
                    <rect className="j-ok" x="270" y="220" width="84" height="19" rx="9.5" />
                    <text className="j-on-dark" x="312" y="233.4" fontSize="9.5" fontWeight="600" textAnchor="middle">
                      ✓ preferred
                    </text>
                  </g>
                </g>
                <text x="36" y="306" fontSize="11">
                  Faithfulness
                </text>
                {[0, 1, 2, 3, 4].map((k) => (
                  <text
                    key={k}
                    ref={(n) => {
                      stars.current[k] = n;
                    }}
                    className="j-star"
                    x={124 + k * 18}
                    y="307"
                    fontSize="15"
                  >
                    ★
                  </text>
                ))}
                <text className="j-muted" x="36" y="336" fontSize="10">
                  Second reviewer agrees ✓
                </text>
                <text className="j-muted" x="36" y="354" fontSize="10">
                  Saved as a preference pair for fine-tuning and evals
                </text>
              </g>

              <g ref={reg("formats")} style={HIDDEN}>
                {["JSON", "CSV", "COCO", "Parquet"].map((o, i) => (
                  <g key={o}>
                    <rect className="j-pill" x={[70, 134, 192, 258][i]} y="446" width={[56, 50, 58, 72][i]} height="26" rx="13" />
                    <text className="j-mono" x={[98, 159, 221, 294][i]} y="463" fontSize="11" textAnchor="middle">
                      {o}
                    </text>
                  </g>
                ))}
              </g>
            </svg>

            <p className="hero-step-line journey-caption" aria-hidden="true">
              {CAPTIONS[step]}
            </p>
            <ol className="sr-only" id="journey-desc">
              {CAPTIONS.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <ol className="hero-steps" aria-label="What we do to data">
              {STEPS.map((s, i) => (
                <li key={s.name}>
                  <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go.current(i === STEPS.length - 1 ? 1 : s.at + 0.03)}>
                    <span className="hero-step-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    {s.name}
                  </button>
                </li>
              ))}
            </ol>
            <p className="journey-chips" ref={reg("chips")} style={{ opacity: 0 }} inert>
              <span>Jump to:</span>
              {SERVICES.map(([id, name]) => (
                <a key={id} href={`#${id}`}>
                  {name}
                </a>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
