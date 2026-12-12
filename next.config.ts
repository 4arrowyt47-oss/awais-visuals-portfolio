import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Lets a second dev server use its own build folder (e.g. NEXT_DIST_DIR=.next-dev)
  // so two servers never lock each other's files. Defaults to the usual .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Hide the round "N" Next.js badge shown in the corner during development.
  devIndicators: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Add hosts here if you serve thumbnails from a remote CDN, e.g.
    // { protocol: "https", hostname: "res.cloudinary.com" }
    remotePatterns: [],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Long-lived caching for media in /public (rename files when replacing them).
        source: "/:dir(images|videos)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
