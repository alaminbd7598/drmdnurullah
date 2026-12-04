// Plain JavaScript config: loads even where Next's native SWC compiler cannot run
// (Hostinger servers with an older glibc), so no TypeScript transpiling is needed.
// Hostinger applies `output: "standalone"` itself.

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
