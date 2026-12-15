import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  trailingSlash: true,
  rewrites() {
    return {
      beforeFiles: ["/", "/page/:number/"].map((source) => ({
        source,
        has: [{ type: "query" as const, key: "s" }],
        destination: "/search/",
      })),
    };
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
