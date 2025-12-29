import type { NextConfig } from "next";
import withPWA from "@ducanh2912/next-pwa";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {},
};

/**
 * Enable PWA ONLY in production
 * Disable it in development
 */
export default withPWA({
  dest: "public",
  // disable: process.env.NODE_ENV === "development",
})(nextConfig);
