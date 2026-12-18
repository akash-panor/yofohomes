import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const immutableCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const mediaPatterns = [
  { protocol: "https", hostname: "gonsjtsqjatzvhpuqrac.supabase.co", pathname: "/storage/v1/object/public/**" },
  { protocol: "http", hostname: "127.0.0.1", port: "54321", pathname: "/storage/v1/object/public/**" },
  { protocol: "http", hostname: "localhost", port: "54321", pathname: "/storage/v1/object/public/**" },
] as const;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [...mediaPatterns],
    // 80 is the hero quality (hero.tsx); Next 16 coerces unlisted qualities to the nearest entry.
    qualities: [75, 80],
    // Dev only: lets the optimizer fetch from the local Supabase stack (127.0.0.1:54321).
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/media/:path*", headers: immutableCache },
      { source: "/fonts/:path*", headers: immutableCache },
    ];
  },
};

export default nextConfig;
