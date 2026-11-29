import type { NextConfig } from "next";

const repoBase = "/portofolio-sindhu";

const nextConfig: NextConfig = {
  devIndicators: { position: "bottom-right" },
  output: "export",
  basePath: repoBase,
  assetPrefix: `${repoBase}/`,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  reactStrictMode: true,
};

export default nextConfig;
