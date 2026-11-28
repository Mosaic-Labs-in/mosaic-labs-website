import type { Metadata } from "next";
import { PageHero, Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";

export const metadata: Metadata = {
  title: "About | Mosaic Labs",
  description:
    "Mosaic Labs is a data-as-a-service company in Ahmedabad. We turn fragmented real-world information into purpose-built, structured datasets.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="About Mosaic Labs" title="A data company that starts with your problem.">
        <p>
          Mosaic Labs is a data-as-a-service company based in Ahmedabad. We turn fragmented real-world information into
          purpose-built, structured datasets for AI, machine learning, analytics and business intelligence.
        </p>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="split-head" data-reveal>
            <h2 className="display-2">Why the name.</h2>
          </div>
          <div className="prose" data-reveal>
            <p>
              A mosaic is made of pieces that mean little alone and something exact together. That is the work: the
              scan, the photo, the recording and the export each hold part of the answer. We put them in order, and
              we never cut a piece to make it fit.
            </p>
          </div>
        </div>
      </section>

      <Points
        title="What we will not do."
        lede="Trust in data is built by the shortcuts nobody takes."
        items={[
          { title: "Guess a number", body: "A value we cannot read with certainty is flagged for review, not filled in." },
          { title: "Lose the source", body: "Every value keeps a line back to the file, page and position it came from." },
          { title: "Sell you a platform", body: "You get the dataset you need, in the format you already use, at a fair price." },
        ]}
      />

      <Closing />
    </>
  );
}
