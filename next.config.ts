import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  // Old domain URLs may already be in sent emails and bookmarks.
  redirects: async () => [
    { source: "/solutions", destination: "/domains", permanent: true },
    { source: "/voice-data", destination: "/domains/voice-ai", permanent: true },
    { source: "/infrastructure-data", destination: "/domains/visual-data", permanent: true },
  ],
};

export default nextConfig;
