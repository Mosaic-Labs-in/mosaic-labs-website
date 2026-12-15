import type { Metadata } from "next";
import Link from "next/link";
import { Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { ConsultButton } from "@/components/Consultation";
import { EpisodePlayer } from "@/components/EpisodePlayer";
import { AUDIO_STORIES } from "@/lib/products";
import { JsonLd } from "@/components/JsonLd";
import { BASE_URL, breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/schema";

const FAQS = [
  {
    q: "What is Audio Stories?",
    a: "Audio Stories is Mosaic Labs' end-to-end AI-voiced audio drama production service covering script, casting, voices, sound design, score, and mastering.",
  },
  {
    q: "What languages does the service support?",
    a: "Audio Stories supports Hindi and English today, with more languages available on request.",
  },
  {
    q: "What does the audio production workflow involve?",
    a: "The workflow spans writing and adapting scripts into scenes and sound cues, casting locked voice profiles per character, performing multi-character voices with ambience and score, and mixing and mastering with a human check on every line.",
  },
  {
    q: "What is included in the three-minute pilot?",
    a: "Send one script and we produce a free three-minute pilot in 72 hours so you can hear the cast, voices, and sound design before committing.",
  },
];

export const metadata: Metadata = {
  title: "Audio Stories | Mosaic Labs",
  description:
    "AI-voiced audio dramas in Hindi and English, produced end to end: script, cast, voices, sound design, score and master. Free 3-minute pilot in 72 hours.",
  alternates: { canonical: "/products/audio-stories" },
  openGraph: {
    title: "Audio Stories | Mosaic Labs",
    description:
      "AI-voiced audio dramas in Hindi and English, produced end to end: script, cast, voices, sound design, score and master. Free 3-minute pilot in 72 hours.",
    url: "/products/audio-stories",
    images: [{ url: "/story/poster.jpg", alt: "Audio Stories by Mosaic Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Stories | Mosaic Labs",
    description:
      "AI-voiced audio dramas in Hindi and English, produced end to end: script, cast, voices, sound design, score and master. Free 3-minute pilot in 72 hours.",
    images: ["/story/poster.jpg"],
  },
};

// Six stations, grouped into three stages so they read like DocPrep's exploded view.
const STAGES = [
  { name: "Write", job: "Shapes the story", parts: ["Script and adaptation into scenes and sound cues", "Casting: a locked voice profile per character"] },
  { name: "Perform", job: "Gives it a voice", parts: ["Multi-character voices, redone line by line", "Ambience, effects and score for every scene"] },
  { name: "Finish", job: "Makes it ready", parts: ["Mix and master to streaming loudness", "A human checks every line before delivery"] },
];

const WHY = [
  "Listeners return for characters that sound the same.",
  "Locked voice profiles keep every character consistent.",
  "Indian names and places pronounced right, every time.",
  "Sound design makes listeners feel the scene.",
  "A human ear checks every single line.",
  "Our own pipeline keeps the cost per minute low.",
];

const SPECS: [string, string][] = [
  ["Languages", "Hindi and English today, more on request"],
  ["Genres", "Thriller, mystery, romance micro-drama and kids' bedtime"],
  ["Cast", "Up to eight distinct voices in one episode"],
  ["Voice profiles", "Tone, pace, pitch and processing locked per character"],
  ["Voice cloning", "Your narrator's voice, only with written consent"],
  ["Pronunciation", "A pronunciation list for every series"],
  ["Sound", "Ambience, effects and score designed per scene"],
  ["Masters", "WAV 48 kHz 24-bit, plus MP3 320 kbps"],
  ["Loudness", "-16 LUFS integrated, -1 dBTP peak"],
  ["Deliverables", "Dialogue, music and effects stems, SRT captions, cue sheet"],
];

const RESULTS = [
  { value: "72", unit: "hours", label: "From one script to a finished, free 3-minute pilot" },
  { value: "48", unit: "hours", label: "Delivery for a 10-minute episode" },
  { value: "30", unit: "min / day", label: "Finished audio at standard capacity" },
  { value: "8", unit: "voices", label: "Distinct characters in a single episode" },
  { value: "-16", unit: "LUFS", label: "Mastered loudness, ready for apps and podcasts" },
  { value: "2", unit: "revisions", label: "Included with every package" },
];

const RATES = [
  { name: "Narration", what: "One voice, music bed, mastering, captions", price: "₹250 / min" },
  { name: "Multi-character drama", what: "Your script, up to 8 voices, effects, music, mix, stems", price: "₹600 / min" },
  { name: "End-to-end story", what: "Script writing or adaptation, full cast, sound design, score, master", price: "₹1,000 / min" },
  { name: "Voice clone setup", what: "One time per voice: consented clone, tuning, locked profile", price: "₹5,000" },
  { name: "Series partner", what: "100+ minutes a month: dedicated producer, priority queue, 15% off", price: "Custom" },
];

export default function AudioStoriesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: BASE_URL },
            { name: "Products", url: `${BASE_URL}/products` },
            { name: "Audio Stories", url: `${BASE_URL}/products/audio-stories` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Audio Stories",
            serviceType: "AI-voiced audio drama production",
            description:
              "AI-voiced audio dramas in Hindi and English, produced end to end: script, cast, voices, sound design, score and master. Free 3-minute pilot in 72 hours.",
            url: `${BASE_URL}/products/audio-stories`,
            provider: { "@id": ORG_ID },
          },
          faqSchema(FAQS),
        ]}
      />
      {/* The reveal: name, line, the episodes themselves, figures. */}
      <section className="launch" aria-labelledby="audio-name">
        <div className="container">
          <Link href="/products" className="crumb crumb-dark">
            Our products
          </Link>
          <p className="launch-kicker">Mosaic Labs presents</p>
          <h1 className="launch-name" id="audio-name">
            {AUDIO_STORIES.name}
          </h1>
          <p className="launch-tagline">{AUDIO_STORIES.tagline}</p>

          <div className="launch-film">
            <EpisodePlayer />
          </div>

          <dl className="figures figures-launch" data-stagger>
            {AUDIO_STORIES.figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="actions">
            <ConsultButton className="btn btn-light btn-lg" magnetic>
              Get a free pilot
            </ConsultButton>
            <a href="#rates" className="text-link text-link-dark">
              See the rate card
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
              Listeners want a new episode every week.
            </h2>
          </div>
          <p className="statement" data-reveal>
            Audio-story apps need fresh episodes every week. Studios, actors and booking slots are slow and costly, and a
            lead voice that drifts between episodes breaks the series.
          </p>
        </div>
      </section>

      {/* Solution & architecture */}
      <section className="section" aria-labelledby="arch-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">Our solution and architecture</p>
            <h2 className="display-2" id="arch-title">
              From script to master in six stations.
            </h2>
            <p className="lede">
              Six stations in three stages. We write and cast, then generate every voice and design the sound, then mix,
              master and check each line by ear.
            </p>
          </div>

          <ol className="exploded" data-stagger>
            <li className="exploded-in">
              <span className="exploded-label">In</span>
              <span>A script, a story idea or a past episode</span>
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
              <span>Masters, stems and captions</span>
              <span className="exploded-meta">WAV, MP3, SRT and a cue sheet</span>
            </li>
          </ol>
        </div>
      </section>

      {/* Why it matters */}
      <section className="section" aria-labelledby="why-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <p className="kicker">Why it matters</p>
            <h2 className="display-2" id="why-title">
              A series lives on its voices.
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

      {/* Benefits realised */}
      <section className="section night" aria-labelledby="results-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker kicker-dark">Benefits realised</p>
            <h2 className="display-2" id="results-title">
              Studio quality, at production speed.
            </h2>
          </div>
          <ul className="results" data-stagger>
            {RESULTS.map((r) => (
              <li key={r.label}>
                <p className="result-value">
                  {r.value}
                  <span className="result-unit">{r.unit}</span>
                </p>
                <p className="result-label">{r.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rate card */}
      <section className="section" id="rates" aria-labelledby="rates-title">
        <div className="container split">
          <div className="split-head" data-reveal>
            <p className="kicker">Rate card</p>
            <h2 className="display-2" id="rates-title">
              Priced per finished minute.
            </h2>
            <p className="fineprint">Prices exclude GST. Two rounds of revisions are included in every package.</p>
          </div>
          <dl className="rates" data-stagger>
            {RATES.map((r) => (
              <div key={r.name}>
                <dt>
                  {r.name}
                  <span>{r.what}</span>
                </dt>
                <dd>{r.price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Points
        title="Frequently asked questions"
        items={FAQS.map((f) => ({ title: f.q, body: f.a }))}
      />

      <Closing title="Send one script. Hear your story in 72 hours.">
        Share a script, a story idea or a past episode you want remade. We send back a free 3-minute pilot and a fixed quote.
      </Closing>
    </>
  );
}
