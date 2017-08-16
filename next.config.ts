import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // disable type and lint checks/ don't make the build fail because of that
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
