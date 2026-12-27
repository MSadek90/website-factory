import type { NextConfig } from "next";

// No admin panel means no server: the build is a plain folder (out/) that any hosting can serve.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
