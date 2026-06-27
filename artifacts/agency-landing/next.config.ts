import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
  allowedDevOrigins: ["*.replit.dev", "*.pike.replit.dev"],

  outputFileTracingRoot: path.join(__dirname, "../.."),
};

export default nextConfig;