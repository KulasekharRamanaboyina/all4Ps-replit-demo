import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
  allowedDevOrigins: ["*.replit.dev", "*.pike.replit.dev"],
};

export default nextConfig;
