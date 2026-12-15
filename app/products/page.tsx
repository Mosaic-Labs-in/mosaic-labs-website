import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { Closing } from "@/components/Closing";
import { ProductCards } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { BASE_URL, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our products | Mosaic Labs",
  description: "Products built from our data work. DocPrep turns messy documents into structured, traceable data; Audio Stories produces AI-voiced audio dramas in Hindi and English.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Our products | Mosaic Labs",
    description: "Products built from our data work. DocPrep turns messy documents into structured, traceable data; Audio Stories produces AI-voiced audio dramas in Hindi and English.",
    url: "/products",
    images: [{ url: "/story/poster.jpg", alt: "Mosaic Labs Products" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our products | Mosaic Labs",
    description: "Products built from our data work. DocPrep turns messy documents into structured, traceable data; Audio Stories produces AI-voiced audio dramas in Hindi and English.",
    images: ["/story/poster.jpg"],
  },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Products", url: `${BASE_URL}/products` },
        ])}
      />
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
