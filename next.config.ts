import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
     formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
  reactCompiler: true,
};

export default nextConfig;
