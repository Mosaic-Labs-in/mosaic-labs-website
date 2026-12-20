import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ],
  // Old domain URLs may already be in sent emails and bookmarks.
  redirects: async () => [
    { source: "/solutions", destination: "/domains", permanent: true },
    { source: "/voice-data", destination: "/domains/voice-ai", permanent: true },
    { source: "/infrastructure-data", destination: "/domains/visual-data", permanent: true },
  ],
};

export default nextConfig;
