import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  reactStrictMode: true,
  serverExternalPackages: ["mysql2"],
  outputFileTracingExcludes: {
    "*": ["./backups/**", "./private/**", "./.tools/**", "./media/**", "./.env*"],
  },
  agentRules: false,
  experimental: { serverActions: { bodySizeLimit: "9mb" } },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/hire-employees", destination: "/employers", permanent: true },
      { source: "/submit-cv", destination: "/register", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
    ];
  },
};

export default config;
