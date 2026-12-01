import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { ProductCards } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Our products | Mosaic Labs",
  description: "Products built from our data work. DocPrep turns messy documents into structured, traceable data; Audio Stories produces AI-voiced audio dramas in Hindi and English.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero kicker="Our products" title="Built from the data work we do every day.">
        <p>When a step in our pipeline proves itself across projects, we turn it into a product you can use directly.</p>
      </PageHero>

      <section className="section">
        <div className="container">
          <ProductCards />
        </div>
      </section>

      <Closing title="Have a problem one of these solves?">
        Send us a few sample pages or one script. We will show you the result before you commit to anything.
      </Closing>
    </>
  );
}
