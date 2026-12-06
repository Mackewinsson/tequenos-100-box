import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  env: {
    SITE_URL: process.env.SITE_URL ?? "https://tequenosmalaga.com",
    WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER ?? "",
    LEAD_WEBHOOK_URL: process.env.LEAD_WEBHOOK_URL ?? "",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      {
        source: "/es",
        destination: "/",
      },
    ];
  },
};

export default nextConfig;
