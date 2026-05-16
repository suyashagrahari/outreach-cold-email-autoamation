import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configure Turbopack to handle browser-only builds
  turbopack: {},

  // Webpack config for production builds and --webpack flag
  webpack: (config, { isServer }) => {
    // Only alias canvas/encoding on client-side builds
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        canvas: false,
        encoding: false,
      };
    }

    return config;
  },
};

export default nextConfig;
