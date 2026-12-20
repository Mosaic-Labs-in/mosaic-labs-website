import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // Every crawler is welcome, AI ones included: we want to be quoted.
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://www.mosaiclabs.in/sitemap.xml",
  };
}
