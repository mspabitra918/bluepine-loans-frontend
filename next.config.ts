import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the workspace root (a stray lockfile in a parent folder confuses detection)
  turbopack: { root: process.cwd() },
};

export default nextConfig;
