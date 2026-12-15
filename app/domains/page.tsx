import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { DomainGlyph } from "@/components/Glyphs";
import { JsonLd } from "@/components/JsonLd";
import { BASE_URL, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Domains | Mosaic Labs",
  description: "Four domains explored so far: energy, voice AI, visual data and document scanning.",
  alternates: { canonical: "/domains" },
  openGraph: {
    title: "Domains | Mosaic Labs",
    description: "Four domains explored so far: energy, voice AI, visual data and document scanning.",
    url: "/domains",
    images: [{ url: "/story/poster.jpg", alt: "Mosaic Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Domains | Mosaic Labs",
    description: "Four domains explored so far: energy, voice AI, visual data and document scanning.",
    images: ["/story/poster.jpg"],
  },
};

const DOMAINS = [
  {
    kind: "energy",
    name: "Energy",
    body: "We build datasets from consumption and operational data to support analytics and efficiency work: readings, bills and logs that arrive in many layouts, brought into one consistent, traceable table.",
    list: ["Consumption and billing records", "Operational and equipment logs", "Consistent units, periods and identifiers"],
    href: "/domains/energy",
  },
  {
    kind: "voice",
    name: "Voice AI",
    body: "We collect and structure speech data for training and evaluating voice-driven systems, with verified transcripts and documented speaker and dialect criteria.",
    list: ["Hindi, Indian English and Gujarati", "Regional dialects and natural code-switching", "Consent-based collection"],
    href: "/domains/voice-ai",
  },
  {
    kind: "visual",
    name: "Visual data",
    body: "We turn images and video into labelled, machine-ready datasets, including review and defect labelling of existing infrastructure inspection imagery.",
    list: ["Road, bridge and dam imagery", "Defects graded against agreed taxonomies", "Reviewer checks on every batch"],
    href: "/domains/visual-data",
  },
  {
    kind: "docs",
    name: "Document scanning",
    body: "DocPrep, our product, converts scanned PDFs, phone photos, forms, tables, contracts and ID cards into clean structured data.",
    list: ["Scans and phone photos", "Forms, tables and contracts", "ID cards"],
    href: "/domains/document-scanning",
  },
] as const;

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Domains", url: `${BASE_URL}/domains` },
        ])}
      />
      <PageHero kicker="Domains" title="Four domains, explored so far.">
        <p>Each one starts with different raw material. The method stays the same: build the dataset that fits the problem, and keep every value traceable.</p>
      </PageHero>

      <section className="section">
        <div className="container">
          <ul className="domain-rows" data-stagger>
            {DOMAINS.map((d) => (
              <li className="domain-row" key={d.name} id={d.kind}>
                <DomainGlyph kind={d.kind} />
                <div>
                  <h2 className="display-3">{d.name}</h2>
                  <p>{d.body}</p>
                  <Link href={d.href} className="text-link">
                    More on {d.name.toLowerCase()}
                  </Link>
                </div>
                <ul className="ticks">
                  {d.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing title="Your domain could be next.">
        If your problem lives in data nobody has structured yet, that is exactly where we start.
      </Closing>
    </>
  );
}
