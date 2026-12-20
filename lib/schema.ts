import type { Metadata } from "next";

export const ORG_ID = "https://www.mosaiclabs.in/#organization";
export const WEBSITE_ID = "https://www.mosaiclabs.in/#website";
export const BASE_URL = "https://www.mosaiclabs.in";

export const HOME_TITLE = "Mosaic Labs | Where data finds structure";
export const HOME_DESCRIPTION =
  "Mosaic Labs is a data-as-a-service company in Ahmedabad, India. We build custom, structured, traceable datasets for AI, analytics and BI.";
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Mosaic Labs: Where data finds structure" };

// Next does not merge openGraph between layout and page, so every page sets the full block.
export function pageMeta({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Mosaic Labs", locale: "en_IN", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
