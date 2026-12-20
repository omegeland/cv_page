import type { NextConfig } from "next";

const config: NextConfig = {
  // Keep the repository's task instructions stable across dev runs.
  agentRules: false,
  experimental: { agentUpgrade: false },
  output: "export",
  images: { unoptimized: true },
  basePath: process.env.BASE_PATH ?? "",
};

export default config;
