import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Skip type checking during build (we run it separately)
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
