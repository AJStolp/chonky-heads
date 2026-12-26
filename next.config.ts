import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A static site: `next build` writes it to out/, which Cloudflare serves.
  output: "export",
};

export default nextConfig;
