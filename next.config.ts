import type { NextConfig } from "next";

// Runs as a Node.js server on Hostinger (Hostinger applies `output: "standalone"` itself).
const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
