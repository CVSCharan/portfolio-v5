import type { NextConfig } from "next";
import { siteOrigin } from "./lib/site-url";

const siteUrl = new URL(siteOrigin());

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: "/api/og/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
      {
        protocol: "https",
        hostname: "iad.microlink.io",
      },
      // Allow next/image to serve OG-generated images from our own domain
      {
        protocol: siteUrl.protocol.replace(":", "") as "https" | "http",
        hostname: siteUrl.hostname,
      },
    ],
  },
  // Path aliases configuration
  // Allows @/path to resolve to ./src/path or ./app/path etc.
  async rewrites() {
    return [];
  },
  // Add module aliases support
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self' data: blob: https: http:",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https: http:",
              "style-src 'self' 'unsafe-inline' https: http:",
              "img-src 'self' data: blob: https: http:",
              "font-src 'self' data: https: http:",
              "connect-src 'self' https: http: wss: ws:",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;