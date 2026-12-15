import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { BASE_URL, breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/schema";

const FAQS = [
  {
    q: "What types of data does Mosaic Labs work with?",
    a: "Mosaic Labs works with documents, photos, recordings, speech, images, video, text, and consumption and operational exports.",
  },
  {
    q: "What does Mosaic Labs' data processing workflow involve?",
    a: "Our four-step pipeline covers acquiring raw data from the field, cleaning and preprocessing it, structuring and labelling it to an agreed schema, and delivering it ready to use.",
  },
  {
    q: "What formats can datasets be delivered in?",
    a: "Datasets can be delivered in Markdown, JSON, Excel, CSV, COCO, Parquet, or your own custom schema.",
  },
  {
    q: "Can Mosaic Labs support custom data requirements?",
    a: "Yes. We build custom real-world datasets to your schema, volume, and edge cases, including a datasheet, consent records, and a QA report.",
  },
];

export const metadata: Metadata = {
  title: "What we do | Mosaic Labs",
  description:
    "The full data pipeline: acquiring raw data from the field, cleaning it, structuring and labelling it, and delivering it in Markdown, JSON or Excel.",
  alternates: { canonical: "/what-we-do" },
  openGraph: {
    title: "What we do | Mosaic Labs",
    description:
      "The full data pipeline: acquiring raw data from the field, cleaning it, structuring and labelling it, and delivering it in Markdown, JSON or Excel.",
    url: "/what-we-do",
    images: [{ url: "/story/poster.jpg", alt: "Mosaic Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "What we do | Mosaic Labs",
    description:
      "The full data pipeline: acquiring raw data from the field, cleaning it, structuring and labelling it, and delivering it in Markdown, JSON or Excel.",
    images: ["/story/poster.jpg"],
  },
};

export default function WhatWeDoPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: BASE_URL },
            { name: "What we do", url: `${BASE_URL}/what-we-do` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Custom Data Pipeline & Dataset Building",
            description:
              "The full data pipeline: acquiring raw data from the field, cleaning it, structuring and labelling it, and delivering it in Markdown, JSON or Excel.",
            url: `${BASE_URL}/what-we-do`,
            provider: { "@id": ORG_ID },
          },
          faqSchema(FAQS),
        ]}
      />
      <PageHero kicker="What we do" title="We build the dataset your problem needs.">
        <p>
          Not a generic dataset, and not a tool you have to learn. We take the information you have, or go and get it,
          and turn it into structured, labelled data that fits the question you are trying to answer.
        </p>
        <p>
          Depending on your project, we handle data collection (gathering required source data), data preprocessing
          (cleaning and preparing existing files, including scans via{" "}
          <Link href="/products/docprep" className="text-link">DocPrep</Link>), and annotation and labelling (adding
          labels or structured information) across our <Link href="/domains" className="text-link">domains</Link>. To
          get started, share a few sample pages or a script through our consultation form.
        </p>
      </PageHero>

      <Points
        numbered
        title="The whole pipeline, in one place."
        lede="Four steps, owned end to end, so nothing is lost between vendors."
        items={[
          {
            title: "Acquire",
            body: "Raw data from the field: documents, photos, recordings, consumption and operational exports, or new collection when the data does not exist yet.",
          },
          {
            title: "Clean and preprocess",
            body: "Straighten, de-noise, de-duplicate and correct misreads. Values we cannot confirm are flagged for a person, never guessed.",
          },
          {
            title: "Structure and label",
            body: "Every value gets a name, a type and a line back to the exact source it came from. Labels follow a schema agreed with you before work starts.",
          },
          {
            title: "Deliver",
            body: "Markdown, JSON or Excel, in the shape your team already uses, ready to open immediately.",
          },
        ]}
      />

      <Points
        title="What you can count on."
        items={[
          { title: "Traceable", body: "Every value keeps a reference to its source page, file and position." },
          { title: "Digit-perfect, or flagged", body: "Numbers are either exactly right or clearly marked for human review. Never silently changed." },
          { title: "Built for your problem", body: "We start from the decision you need to make, then design the dataset around it." },
          { title: "Fairly priced", body: "You pay for the dataset you need, quoted up front, not for a platform you do not." },
        ]}
      />

      <Points
        title="Frequently asked questions"
        items={FAQS.map((f) => ({ title: f.q, body: f.a }))}
      />

      <Closing />
    </>
  );
}
