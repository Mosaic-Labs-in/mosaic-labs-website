import type { MetadataRoute } from "next";
import { DOMAINS } from "@/lib/domains";

const BASE_URL = "https://www.mosaiclabs.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/what-we-do`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/domains`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/products`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/products/docprep`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/products/audio-stories`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/insights`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const domainRoutes: MetadataRoute.Sitemap = DOMAINS.map((domain) => ({
    url: `${BASE_URL}/domains/${domain.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...domainRoutes];
}
