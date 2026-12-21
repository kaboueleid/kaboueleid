import type { NextConfig } from "next";

export default {
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  allowedDevOrigins: ["192.168.*.*"],
  experimental: {
    agentFeedback: false,
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
} as NextConfig;
