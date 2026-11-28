"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    title: "Acquire",
    body: "We collect the raw material where it lives: scanned PDFs, phone photos, recordings, meter exports, field sheets. Nothing is cleaned yet, and nothing is thrown away.",
  },
  {
    title: "Clean",
    body: "Pages are straightened, noise is removed and obvious misreads are corrected. A value we cannot read with certainty is flagged for a person to check. It is never guessed.",
  },
  {
    title: "Structure and label",
    body: "Every value gets a name, a type and a line back to the exact page and position it came from.",
  },
  {
    title: "Deliver",
    body: "You get the dataset in the format your team already works in: Markdown, JSON or Excel, ready to use immediately.",
  },
];

const FORMATS = ["JSON", "Excel", "Markdown"] as const;

/** One electricity bill, shown at each stage of the pipeline. */
function Record({ step }: { step: number }) {
  const [fmt, setFmt] = useState<(typeof FORMATS)[number]>("JSON");

  if (step === 0)
    return (
      <div className="rec rec-raw" aria-label="Raw scan with reading errors">
        <div className="rec-scan">
          <p>ELECTRICITY BlLL  APR</p>
          <p>CONSUMER N0  1O23 4567 89</p>
          <p>UNITS C0NSUMED   4,l8O</p>
          <p>AMOUNT DUE  Rs 3,9l2.0O</p>
          <p className="rec-smudge">METER READ  1,2█8</p>
        </div>
        <p className="rec-meta">bill_0412.pdf, page 1, scanned at an angle</p>
      </div>
    );

  if (step === 1)
    return (
      <div className="rec" aria-label="Cleaned text with one value flagged">
        <dl className="rec-lines">
          <div><dt>Consumer no.</dt><dd><mark>1023456789</mark></dd></div>
          <div><dt>Units consumed</dt><dd><mark>4,180</mark> kWh</dd></div>
          <div><dt>Amount due</dt><dd>₹ <mark>3,912.00</mark></dd></div>
          <div className="is-flagged"><dt>Meter reading</dt><dd>1,2?8 <span className="flag">Flagged for review</span></dd></div>
        </dl>
        <p className="rec-meta">3 misreads corrected, 1 value sent to a person</p>
      </div>
    );

  if (step === 2)
    return (
      <div className="rec" aria-label="Structured record with sources">
        <pre className="rec-code">{`{
  "consumer_no": "1023456789",
  "units_kwh": 4180,
  "amount_due_inr": 3912.00,
  "meter_reading": null,
  "review": ["meter_reading"],
  "source": "bill_0412.pdf#p1"
}`}</pre>
        <p className="rec-meta">Each field keeps its page and position</p>
      </div>
    );

  return (
    <div className="rec" aria-label="Delivered in three formats">
      <div className="tabs" role="tablist" aria-label="Format">
        {FORMATS.map((f) => (
          <button key={f} role="tab" aria-selected={fmt === f} className="tab" onClick={() => setFmt(f)}>
            {f}
          </button>
        ))}
      </div>
      {fmt === "JSON" && <pre className="rec-code">{`[{ "consumer_no": "1023456789",
   "units_kwh": 4180,
   "amount_due_inr": 3912.00 }, …]`}</pre>}
      {fmt === "Excel" && (
        <table className="rec-table">
          <thead><tr><th>consumer_no</th><th>units_kwh</th><th>amount_due_inr</th></tr></thead>
          <tbody>
            <tr><td>1023456789</td><td>4180</td><td>3912.00</td></tr>
            <tr><td>1023456790</td><td>2955</td><td>2764.50</td></tr>
          </tbody>
        </table>
      )}
      {fmt === "Markdown" && <pre className="rec-code">{`| consumer_no | units_kwh | amount_due_inr |
|-------------|-----------|----------------|
| 1023456789  | 4180      | 3912.00        |`}</pre>}
      <p className="rec-meta">Every bill, one file, your format</p>
    </div>
  );
}

/** The method chapter: steps scroll, the record beside them changes with the active step. */
export function Specimen() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="method">
      <ol className="method-steps">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            data-step={i}
            ref={(n) => {
              refs.current[i] = n;
            }}
            className={`method-step${active === i ? " is-active" : ""}`}
          >
            <span className="method-num" aria-hidden="true">{i + 1}</span>
            <h3 className="method-title">{s.title}</h3>
            <p className="method-body">{s.body}</p>
            {/* Phones show each record inline; wide screens use the sticky one. */}
            <div className="method-inline">
              <Record step={i} />
            </div>
          </li>
        ))}
      </ol>
      <div className="method-stage" aria-live="polite">
        <div className="method-stage-card">
          <div className="method-progress" aria-hidden="true">
            {STEPS.map((s, i) => (
              <span key={s.title} className={i <= active ? "is-done" : ""}></span>
            ))}
          </div>
          <Record key={active} step={active} />
        </div>
      </div>
    </div>
  );
}
