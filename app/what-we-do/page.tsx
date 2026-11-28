import type { Metadata } from "next";
import { PageHero, Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";

export const metadata: Metadata = {
  title: "What we do | Mosaic Labs",
  description:
    "The full data pipeline: acquiring raw data from the field, cleaning it, structuring and labelling it, and delivering it in Markdown, JSON or Excel.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero kicker="What we do" title="We build the dataset your problem needs.">
        <p>
          Not a generic dataset, and not a tool you have to learn. We take the information you have, or go and get it,
          and turn it into structured, labelled data that fits the question you are trying to answer.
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

      <Closing />
    </>
  );
}
