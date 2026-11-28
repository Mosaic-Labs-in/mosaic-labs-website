import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { RouteMap } from "@/components/Glyphs";

export const metadata: Metadata = {
  title: "Field notes | Mosaic Labs",
  description: "Notes from our work: waste collection routes with AMC, document scanning, and Indic speech data.",
};

const NOTES = [
  {
    id: "amc",
    client: "Ahmedabad Municipal Corporation (ongoing)",
    title: "Where the waste route can be shorter.",
    body: [
      "Waste collection costs are set by routes and by how well waste is sorted at source. Both were recorded, but not in a form anyone could analyse together.",
      "We are structuring data on bins, routes and segregation practices so that route planning can be optimised and segregation gaps can be seen street by street. The goal is smarter, lower-cost collection.",
    ],
    visual: <RouteMap />,
  },
  {
    id: "documents",
    client: "Document scanning",
    title: "Paper in, structured data out.",
    body: [
      "Businesses still run on scanned PDFs, phone photos of forms, tables inside contracts and ID cards. We turn them into clean, structured data.",
      "Every extracted value stays linked to its place on the page. Numbers are digit-perfect or flagged for human review, never silently changed.",
    ],
  },
  {
    id: "voice",
    client: "Voice AI",
    title: "Speech the way people actually speak.",
    body: [
      "Speech models trained on standard accents struggle with regional pronunciation and mixed-language sentences. We collect and structure Hindi, Indian English and Gujarati speech, including Kathiyawadi and Northern Gujarati variation and natural code-switching, with verified transcripts.",
    ],
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHero kicker="Field notes" title="What we have learned, building the data.">
        <p>Short notes from real projects. No trend pieces.</p>
      </PageHero>

      <section className="section">
        <div className="container notes">
          {NOTES.map((n) => (
            <article className={`note${n.visual ? " has-visual" : ""}`} id={n.id} key={n.id} data-reveal>
              <div className="note-copy">
                <p className="case-client">{n.client}</p>
                <h2 className="display-3">{n.title}</h2>
                {n.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {n.visual}
            </article>
          ))}
        </div>
      </section>

      <Closing />
    </>
  );
}
