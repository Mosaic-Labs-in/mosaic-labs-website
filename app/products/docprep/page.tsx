import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { Compare } from "@/components/Compare";
import { ConsultButton } from "@/components/Consultation";
import { VideoPlayer } from "@/components/VideoPlayer";
import { DOCPREP, DOCPREP_NOTES } from "@/lib/products";

export const metadata: Metadata = {
  title: "DocPrep | Mosaic Labs",
  description:
    "DocPrep turns scanned PDFs, phone photos, forms, tables, contracts and IDs into clean Markdown, JSON and Excel. Every value keeps its page and box; every number is digit-perfect or flagged.",
};

// Stages of the pipeline, drawn as an exploded view: what each part does, and what it is made of.
const STAGES = [
  { name: "Front", job: "Fixes the page", parts: ["Intake of PDFs and photos", "Document type triage", "Straighten, rotate, de-skew"] },
  { name: "Core", job: "Reads the page", parts: ["Layout model finds blocks", "TableFormer rebuilds tables", "OCR reads every word"] },
  { name: "Back", job: "Checks the work", parts: ["Joins tables across pages", "Normalises numbers and scales", "Second reader, then flags"] },
];

const WHY = [
  "A wrong loan amount costs more than a slow one.",
  "Retyping documents by hand is slow and error-prone.",
  "Every value traceable back to its page and box.",
  "Numbers it cannot confirm are flagged, not guessed.",
  "One pipeline for PDFs, scans, faxes and photos.",
  "Output drops straight into spreadsheets and systems.",
];

const SPECS: [string, string][] = [
  ["Inputs", "Digital PDFs, scans, fax copies and phone photos"],
  ["Document families", "Financial statements, tax, loan, legal and KYC IDs"],
  ["Page fixing", "Straightens, rotates and de-skews every page first"],
  ["Reading", "Layout model, TableFormer tables and OCR text"],
  ["Tables", "Multi-page tables joined into one clean table"],
  ["Number check", "A second reader re-reads every single number"],
  ["Traceability", "Each value keeps page, box, raw text, confidence"],
  ["Review", "Click any value to see it on the page"],
  ["Outputs", "Markdown, JSON and Excel, downloadable per document"],
  ["Speed", "About three seconds per page on a laptop GPU"],
];

const RESULTS = [
  { value: "74.2", unit: "/ 100", vs: "Plain OCR: 10.4", label: "Overall score on development documents", note: 1 },
  { value: "37.8", unit: "/ 100", vs: "Plain OCR: 10.4", label: "On real documents it never trained on", note: 2 },
  { value: "1,316", unit: "of 1,820", label: "Label-value pairs extracted correctly", note: 1 },
  { value: "4,154", unit: "of 4,617", label: "Values traced to their exact box on the page", note: "1, 3" },
  { value: "98.5", unit: "/ 100", label: "Score on clean digital financial statements", note: 1 },
  { value: "2.95", unit: "s / page", label: "Processing time on an RTX 3050 laptop GPU", note: 1 },
];

export default function DocPrepPage() {
  return (
    <>
      {/* The reveal: name, line, film, figures. */}
      <section className="launch" aria-labelledby="docprep-name">
        <div className="container">
          <Link href="/products" className="crumb crumb-dark">
            Our products
          </Link>
          <p className="launch-kicker">Mosaic Labs presents</p>
          <h1 className="launch-name" id="docprep-name">
            DocPrep
          </h1>
          <p className="launch-tagline">{DOCPREP.tagline}</p>

          <div className="launch-film">
            <VideoPlayer
              wide
              src="/products/docprep/docprep-film.mp4"
              poster="/products/docprep/poster.jpg"
              label="DocPrep film, 2 minutes 34 seconds, narrated with on-screen captions"
              length="2:34"
              cta="Watch DocPrep"
            />
          </div>

          <dl className="figures figures-launch" data-stagger>
            {DOCPREP.figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.value}
                  <sup>{f.note}</sup>
                </dd>
              </div>
            ))}
          </dl>

          <div className="actions">
            <ConsultButton className="btn btn-light btn-lg" magnetic>
              Book a demo
            </ConsultButton>
            <a href="#specs" className="text-link text-link-dark">
              See specifications
            </a>
          </div>
        </div>
      </section>

      {/* Client problem */}
      <section className="section" aria-labelledby="problem-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <p className="kicker">The client problem</p>
            <h2 className="display-2" id="problem-title">
              Documents arrive in every condition.
            </h2>
          </div>
          <p className="statement" data-reveal>
            Lenders, auditors and back offices receive scanned statements, forms, contracts and IDs in every condition.
            Retyping them is slow, costly and error-prone, and one wrong number travels everywhere.
          </p>
        </div>
      </section>

      {/* Solution & architecture: the exploded view */}
      <section className="section" aria-labelledby="arch-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">Our solution and architecture</p>
            <h2 className="display-2" id="arch-title">
              Three stages, one promise.
            </h2>
            <p className="lede">
              Three stages. The front straightens each page and identifies the document. The core reads layout, tables
              and text. The back joins tables, normalises numbers and double-checks every digit.
            </p>
          </div>

          <ol className="exploded" data-stagger>
            <li className="exploded-in">
              <span className="exploded-label">In</span>
              <span>PDF, scan, fax or photo</span>
            </li>
            {STAGES.map((s) => (
              <li className="exploded-stage" key={s.name}>
                <span className="exploded-label">{s.name}</span>
                <h3 className="exploded-job">{s.job}</h3>
                <ul className="ticks">
                  {s.parts.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
            <li className="exploded-out">
              <span className="exploded-label">Out</span>
              <span>Markdown, JSON, Excel</span>
              <span className="exploded-meta">each value: page, box, raw text, confidence</span>
            </li>
          </ol>
        </div>
      </section>

      {/* The beauty shot: drag from scan to result */}
      <section className="section" aria-labelledby="trace-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <h2 className="display-2" id="trace-title">
              Every value, back to its pixels.
            </h2>
            <p className="lede">
              Drag across a passport and an ID card. Green is a value DocPrep read. Orange is one the two readers
              disagreed on, so a person checks it.
            </p>
            <p className="fineprint">Synthetic specimen documents. No real person is shown.</p>
          </div>
          <Compare before="/products/docprep/scan.webp" after="/products/docprep/read.webp" alt="Specimen passport and ID card" />
        </div>
      </section>

      {/* Why it matters */}
      <section className="section" aria-labelledby="why-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <p className="kicker">Why it matters</p>
            <h2 className="display-2" id="why-title">
              Speed is nothing without trust.
            </h2>
          </div>
          <ul className="bullets" data-stagger>
            {WHY.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Spec sheet */}
      <section className="section" id="specs" aria-labelledby="specs-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <p className="kicker">Features and specifications</p>
            <h2 className="display-2" id="specs-title">
              The spec sheet.
            </h2>
          </div>
          <dl className="specs" data-stagger>
            {SPECS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Benefits realised, with the fine print a launch always carries */}
      <section className="section night" aria-labelledby="results-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker kicker-dark">Benefits realised</p>
            <h2 className="display-2" id="results-title">
              Measured, not promised.
            </h2>
          </div>
          <ul className="results" data-stagger>
            {RESULTS.map((r) => (
              <li key={r.label}>
                <p className="result-value">
                  {r.value}
                  <span className="result-unit">{r.unit}</span>
                  <sup>{r.note}</sup>
                </p>
                <p className="result-label">{r.label}</p>
                {r.vs && <p className="result-vs">{r.vs}</p>}
              </li>
            ))}
          </ul>
          <ol className="footnotes">
            {DOCPREP_NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        </div>
      </section>

      <Closing title="See DocPrep read your documents.">
        Send us a few sample pages. We will show you the Markdown, the JSON and every flag, before you commit to anything.
      </Closing>
    </>
  );
}
