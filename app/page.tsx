import Link from "next/link";
import { Closing } from "@/components/Closing";
import { ConsultButton } from "@/components/Consultation";
import { DomainGlyph, RouteMap } from "@/components/Glyphs";
import { HeroMosaic } from "@/components/HeroMosaic";
import { Specimen } from "@/components/Specimen";
import { ProductCards } from "@/components/ProductCard";
import { VideoPlayer } from "@/components/VideoPlayer";

const PIECES = [
  ["Scanned PDF", "Delivery note, page 3 of 41"],
  ["Phone photo", "A form, shot at an angle"],
  ["Voice note", "Hindi and English, mid-sentence"],
  ["Meter export", "Eighteen months, three layouts"],
  ["ID card", "Front and back, with glare"],
  ["Field sheet", "Bin counts, written by hand"],
] as const;

const LEDGER = [
  { value: "4,180 kWh", source: "bill_0412.pdf, page 1, line 14", ok: true },
  { value: "₹ 3,912.00", source: "bill_0412.pdf, page 1, line 18", ok: true },
  { value: "1,2?8", source: "meter_photo_07.jpg, digit 3 unreadable", ok: false },
];

const DOMAINS = [
  {
    kind: "energy",
    name: "Energy",
    body: "Datasets built from consumption and operational data, for analytics and efficiency work.",
  },
  {
    kind: "voice",
    name: "Voice AI",
    body: "Speech collected and structured for training and evaluating voice systems, across Hindi, Indian English and Gujarati. Audio Stories, our product, turns scripts into voiced audio dramas.",
    href: "/voice-data",
  },
  {
    kind: "visual",
    name: "Visual data",
    body: "Images and video turned into labelled, machine-ready datasets, including road, bridge and dam inspection imagery.",
    href: "/infrastructure-data",
  },
  {
    kind: "docs",
    name: "Document scanning",
    body: "DocPrep, our product, converts scanned PDFs, phone photos, forms, tables, contracts and ID cards into clean structured data.",
    href: "/products/docprep",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Exposition: who we are, in one line. */}
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="kicker">Data as a service, from Ahmedabad</p>
            <h1 className="display-1">Where data finds structure.</h1>
            <p className="lede">
              You bring the problem, we build the data. Mosaic Labs turns fragmented real-world information into
              structured, purpose-built datasets for AI, machine learning, analytics and business intelligence.
            </p>
            <div className="actions">
              <ConsultButton className="btn btn-solid btn-lg" magnetic>
                Bring us a problem
              </ConsultButton>
              <a href="#story" className="btn btn-ghost btn-lg" data-magnetic data-cursor="Watch">
                <span className="play-dot" aria-hidden="true"></span>
                Watch the story <span className="btn-meta">1:04</span>
              </a>
            </div>
          </div>
          <HeroMosaic />
        </div>
      </section>

      {/* Conflict: the raw material. */}
      <section className="section" id="pieces" aria-labelledby="pieces-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <h2 className="display-2" id="pieces-title">
              Real-world information arrives in pieces.
            </h2>
            <p className="lede">
              A scanned contract. A photo of a form. A recording that switches language mid-sentence. Each holds
              something useful, and none of it is ready for a model or a spreadsheet.
            </p>
          </div>
          <ul className="pieces" data-stagger data-parallax="-0.05">
            {PIECES.map(([kind, detail]) => (
              <li className="piece" key={kind}>
                <span className="piece-kind">{kind}</span>
                <span className="piece-detail">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rising action: the method, shown on one record. */}
      <section className="section" id="method" aria-labelledby="method-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="display-2" id="method-title">
              One record, four steps.
            </h2>
            <p className="lede">
              Here is a single electricity bill moving through the pipeline. Every dataset we build follows the same
              path, from the field to a file your team can open.
            </p>
          </div>
          <Specimen />
        </div>
      </section>

      {/* Climax: the promise that makes the data trustworthy. */}
      <section className="section night" id="promise" aria-labelledby="promise-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <h2 className="display-2" id="promise-title">
              Digit-perfect, or flagged.
            </h2>
            <p className="lede">
              Numbers are never silently changed. Every value stays traceable to its source, and anything we cannot
              confirm goes to a person, marked, instead of being guessed.
            </p>
          </div>
          <ul className="ledger" data-stagger>
            {LEDGER.map((r) => (
              <li key={r.value} className={`ledger-row${r.ok ? "" : " is-flagged"}`} tabIndex={0} data-cursor="Trace">
                <span className="ledger-value">{r.value}</span>
                <span className="ledger-source">{r.source}</span>
                <span className="ledger-status">{r.ok ? "Verified" : "Flagged for review"}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reach: where the method has been applied. */}
      <section className="section" id="domains" aria-labelledby="domains-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="display-2" id="domains-title">
              Four domains, explored so far.
            </h2>
            <p className="lede">Different raw material, the same discipline.</p>
          </div>
          <ul className="domains" data-stagger>
            {DOMAINS.map((d) => {
              const inner = (
                <>
                  <DomainGlyph kind={d.kind} />
                  <span className="domain-name">{d.name}</span>
                  <span className="domain-body">{d.body}</span>
                  {"href" in d && <span className="domain-go">Read more</span>}
                </>
              );
              return (
                <li key={d.name}>
                  {"href" in d ? (
                    <Link href={d.href} className="domain is-link" data-cursor="Open">
                      {inner}
                    </Link>
                  ) : (
                    <div className="domain">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* The product: what the method became. */}
      <section className="section" id="products" aria-labelledby="products-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="display-2" id="products-title">
              Our products.
            </h2>
            <p className="lede">When a step in our pipeline proves itself, we turn it into something you can use directly.</p>
          </div>
          <ProductCards />
        </div>
      </section>

      {/* Proof: real projects. */}
      <section className="section" id="field" aria-labelledby="field-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="display-2" id="field-title">
              In the field.
            </h2>
          </div>
          <div className="field">
            <article className="case case-lead">
              <RouteMap />
              <div className="case-copy" data-reveal>
                <p className="case-client">
                  Ahmedabad Municipal Corporation <span className="case-status">(ongoing)</span>
                </p>
                <h3 className="display-3">Smarter, lower-cost waste collection.</h3>
                <p>
                  Optimised route planning and segregation analysis for waste collection. Structured data on bins,
                  routes and segregation practices shows where collection can be shorter and where sorting breaks
                  down.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* The film: the whole arc, in one minute, in the one warm room. */}
      <section className="section warm" id="story" aria-labelledby="story-title">
        <div className="container story-grid">
          <div className="story-copy" data-reveal>
            <h2 className="display-2" id="story-title">
              The story, in a minute.
            </h2>
            <p className="lede">From scattered information to structured data, told by the nine tiles of our mark.</p>
          </div>
          <div className="story-screen">
            <VideoPlayer
              centered
              src="/story/mosaic-story.mp4"
              poster="/story/poster.jpg"
              label="Mosaic Labs story film, 64 seconds, narrated"
              length="1:04"
              cta="Play the story"
            />
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
