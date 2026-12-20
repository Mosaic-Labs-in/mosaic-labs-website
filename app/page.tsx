import Link from "next/link";
import { Closing } from "@/components/Closing";
import { ConsultButton } from "@/components/Consultation";
import { DomainGlyph, RouteMap } from "@/components/Glyphs";
import { HeroJourney } from "@/components/HeroJourney";
import { Specimen } from "@/components/Specimen";
import { ProductCards } from "@/components/ProductCard";
import { VideoPlayer } from "@/components/VideoPlayer";
import { HOME_DESCRIPTION, HOME_TITLE, pageMeta } from "@/lib/schema";

export const metadata = pageMeta({ path: "/", title: HOME_TITLE, description: HOME_DESCRIPTION });

// What we provide. Each id is a jump target from the hero's last frame.
const SERVICES = [
  {
    id: "svc-collection",
    title: "Data collection",
    body: "Real-world data gathered to your spec, from people and places your users actually come from.",
    list: ["Speech in Hindi, Indian English and Gujarati, dialects included", "Images, video and documents from the field", "Consent and source metadata recorded for every item"],
    for: "When the data you need does not exist yet.",
  },
  {
    id: "svc-annotation",
    title: "Annotation and labelling",
    body: "Your taxonomy, applied by trained annotators, with every batch sampled by a second reviewer.",
    list: ["Boxes, polygons, masks and keypoints", "Transcripts, intents, entities and sentiment", "AI pre-labels checked and corrected"],
    for: "When you have data but no ground truth.",
  },
  {
    id: "svc-preprocessing",
    title: "Data preprocessing",
    body: "Messy files made clean, consistent and ready for a model or a spreadsheet.",
    list: ["De-duplication, de-noising and normalisation", "Tables and fields extracted from scans with DocPrep", "Personal details masked; gaps flagged, never guessed"],
    for: "When your data exists but nobody can use it.",
  },
  {
    id: "svc-feedback",
    title: "Human feedback for LLMs",
    body: "People who read, compare and rate model answers, so you know where your model fails before users do.",
    list: ["Preference pairs and rankings for fine-tuning", "Rubric scoring: faithfulness, safety, tone", "Evaluation and red-team sets in Indian languages"],
    for: "When you are fine-tuning or testing an LLM.",
  },
  {
    id: "svc-datasets",
    title: "Custom real-world datasets",
    body: "All of the above, end to end: a dataset built from real data for your exact problem, documented and delivered in your format.",
    list: ["Built to your schema, volume and edge cases", "Datasheet, consent records and a QA report", "JSON, CSV, COCO, Parquet or your own schema"],
    for: "When you want one team to own the data from field to file.",
  },
];

const MODALITIES = ["Speech", "Images", "Video", "Documents", "Text", "Sensor and meter logs"];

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
    href: "/domains/energy",
  },
  {
    kind: "voice",
    name: "Voice AI",
    body: "Speech collected and structured for training and evaluating voice systems, across Hindi, Indian English and Gujarati. Audio Stories, our product, turns scripts into voiced audio dramas.",
    href: "/domains/voice-ai",
  },
  {
    kind: "visual",
    name: "Visual data",
    body: "Images and video turned into labelled, machine-ready datasets, including road, bridge and dam inspection imagery.",
    href: "/domains/visual-data",
  },
  {
    kind: "docs",
    name: "Document scanning",
    body: "DocPrep, our product, converts scanned PDFs, phone photos, forms, tables, contracts and ID cards into clean structured data.",
    href: "/domains/document-scanning",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Exposition: who we are, in one line. */}
      <HeroJourney>
        <p className="kicker">Data for AI, from Ahmedabad</p>
        <h1 className="display-1">Where data finds structure.</h1>
        <p className="lede">
          We collect, clean, label and evaluate real-world data, and deliver custom datasets your models can learn
          from: speech, images, video, documents, text and sensor logs. You bring the problem; we build the data.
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
      </HeroJourney>

      {/* What we provide: the five services, in plain words. */}
      <section className="section" id="services" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">What we provide</p>
            <h2 className="display-2" id="services-title">
              Everything between raw data and a model.
            </h2>
            <p className="lede">
              Mosaic Labs is a data-as-a-service and data infrastructure company that helps businesses build custom,
              structured datasets for AI applications. Take one service or all five—every project starts with a sample,
              so you judge the quality before you commit.
            </p>
            <ul className="modalities" aria-label="Data we work with">
              {MODALITIES.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <ol className="points is-numbered services" data-stagger>
            {SERVICES.map((sv, i) => (
              <li className="point" id={sv.id} key={sv.id}>
                <span className="point-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="point-title">{sv.title}</h3>
                <p className="point-body">{sv.body}</p>
                <ul className="ticks">
                  {sv.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <p className="service-for">{sv.for}</p>
              </li>
            ))}
          </ol>
          <div className="actions" data-reveal>
            <ConsultButton className="btn btn-solid btn-lg" magnetic>
              Start with a sample
            </ConsultButton>
            <Link href="/what-we-do" className="text-link">
              How we work
            </Link>
          </div>
        </div>
      </section>

      {/* Rising action: the method, shown on one record. */}
      <section className="section" id="method" aria-labelledby="method-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 className="display-2" id="method-title">
              One record, end to end.
            </h2>
            <p className="lede">
              An example from our document work: one electricity bill moving through the pipeline. Every dataset
              follows the same path, from the field to a file your team can open.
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
