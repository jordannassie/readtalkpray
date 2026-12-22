import type { NextConfig } from "next";

// Temporary recovery fallback for the retired Supabase project. Only public client keys are used.
const retiredSupabaseHost = "eeeprmtermreavivzswn.supabase.co";
const configuredSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const useRecoveryConfig = !configuredSupabaseUrl || configuredSupabaseUrl.includes(retiredSupabaseHost);

const nextConfig: NextConfig = {
  ...(useRecoveryConfig ? {
    env: {
      NEXT_PUBLIC_SUPABASE_URL: "https://tojzjrtrjyzsqtrdybdl.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvanpqcnRyanl6c3F0cmR5YmRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5NDI0NTcsImV4cCI6MjExMzUxODQ1N30.J0WUywclt5lQ7qC2l0KLFdg6L0A-3v_AxVFWV_9EfJg",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_VEcLad67bjeZ2s0NLqvdkw_CMr35Spk",
    },
  } : {}),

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
