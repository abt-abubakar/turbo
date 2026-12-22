import type { NextConfig } from "next";


const DASHBOARD_URL =
  process.env.DASHBOARD_URL || "http://localhost:3001";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",

  transpilePackages: ["@repo/ui", "@repo/lib", "@repo/env"],

  async rewrites() {
    return [
      {
        source: "/api/auth/:path*",
        destination: `${DASHBOARD_URL}/api/auth/:path*`,
      },
      {
        source: "/api/cart/:path*",
        destination: `${DASHBOARD_URL}/api/cart/:path*`,
      },
    ];
  },
};


export default nextConfig;
