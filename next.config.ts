import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use Edge runtime for API routes where possible
  experimental: {
    // missing static typing for this setup, handled by the adapter
  }
};

export default nextConfig;
