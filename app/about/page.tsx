import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Points } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { BASE_URL, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About | Mosaic Labs",
  description:
    "Mosaic Labs is a data-as-a-service company in Ahmedabad. We turn fragmented real-world information into purpose-built, structured datasets.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Mosaic Labs",
    description:
      "Mosaic Labs is a data-as-a-service company in Ahmedabad. We turn fragmented real-world information into purpose-built, structured datasets.",
    url: "/about",
    images: [{ url: "/story/poster.jpg", alt: "Mosaic Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Mosaic Labs",
    description:
      "Mosaic Labs is a data-as-a-service company in Ahmedabad. We turn fragmented real-world information into purpose-built, structured datasets.",
    images: ["/story/poster.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "About", url: `${BASE_URL}/about` },
        ])}
      />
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
            <p>
              Explore <Link href="/what-we-do" className="text-link">what we do</Link> to see our four-step pipeline,
              browse the <Link href="/domains" className="text-link">domains</Link> we work across, or view our{" "}
              <Link href="/products" className="text-link">products</Link> (DocPrep and Audio Stories).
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
