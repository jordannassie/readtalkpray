import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  agentRules: false,
  // Blog posts are read from content/blog at request time by the sitemap, so ship them with server functions.
  outputFileTracingIncludes: {
    "/*": ["./content/blog/**/*"],
  },
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { source: "/start", destination: "/app/start", permanent: false },
      { source: "/start-a-church", destination: "/app/start", permanent: false },
      { source: "/my-church", destination: "/app", permanent: false },
      { source: "/christianity/does-god-hear-prayer", destination: "/christianity/does-god-hear-my-prayers", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/app", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
      { source: "/app/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      { source: "/video/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/hero/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/bible/web/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      ...["/app", "/app/:path*", "/api/:path*", "/admin", "/dashboard", "/dashboard/:path*", "/login", "/login/:path*", "/signup", "/csv", "/profile", "/leader", "/events", "/training"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tojzjrtrjyzsqtrdybdl.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
