import type { NextConfig } from "next";

const backendUrl =
  process.env.BACKEND_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:3000";

const nextConfig: NextConfig = {
  async rewrites() {
    const clean = backendUrl.replace(/\/$/, "");
    return [
      {
        source: "/api-backend/:path*",
        destination: `${clean}/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.dicebear.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
