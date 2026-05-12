import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/first-pass-demo",
  images: { unoptimized: true },
};

export default nextConfig;
