import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Our products | Mosaic Labs",
  description: "Software built from our data work. DocPrep turns messy business documents into structured, traceable data.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero kicker="Our products" title="Built from the data work we do every day.">
        <p>When a step in our pipeline proves itself across projects, we turn it into a product you can use directly.</p>
      </PageHero>

      <section className="section">
        <div className="container">
          <ProductCard />
        </div>
      </section>

      <Closing title="Have a document problem?">
        Send us a few sample pages. We will show you what DocPrep reads, and what it flags.
      </Closing>
    </>
  );
}
