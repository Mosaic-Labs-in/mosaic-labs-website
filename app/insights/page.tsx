import Link from "next/link";
import { PageHero } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { BASE_URL, breadcrumbSchema, pageMeta } from "@/lib/schema";

export const metadata = pageMeta({
  path: "/insights",
  title: "Field notes from our data projects | Mosaic Labs",
  description:
    "Field notes from Mosaic Labs projects: document scanning and speech data in Hindi, Indian English and Gujarati.",
});

const NOTES = [
  {
    id: "documents",
    client: "Document scanning",
    title: "Paper in, structured data out.",
    body: [
      "Businesses still run on scanned PDFs, phone photos of forms, tables inside contracts and ID cards. We turn them into clean, structured data.",
      "Every extracted value stays linked to its place on the page. Numbers are digit-perfect or flagged for human review, never silently changed.",
    ],
    href: "/domains/document-scanning",
    linkLabel: "Explore document scanning",
  },
  {
    id: "voice",
    client: "Voice AI",
    title: "Speech the way people actually speak.",
    body: [
      "Speech models trained on standard accents struggle with regional pronunciation and mixed-language sentences. We collect and structure Hindi, Indian English and Gujarati speech, including Kathiyawadi and Northern Gujarati variation and natural code-switching, with verified transcripts.",
    ],
    href: "/domains/voice-ai",
    linkLabel: "Explore Voice AI",
  },
];

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Field notes", url: `${BASE_URL}/insights` },
        ])}
      />
      <PageHero kicker="Field notes" title="What we have learned, building the data.">
        <p>Short notes from real projects. No trend pieces.</p>
      </PageHero>

      <section className="section">
        <div className="container notes">
          {NOTES.map((n) => (
            <article className="note" id={n.id} key={n.id} data-reveal>
              <div className="note-copy">
                <p className="case-client">{n.client}</p>
                <h2 className="display-3">{n.title}</h2>
                {n.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <Link href={n.href} className="text-link">
                  {n.linkLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Closing />
    </>
  );
}
