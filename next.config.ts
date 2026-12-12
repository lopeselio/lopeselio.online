import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain site to /out that any host can serve.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Next.js upgrade reminders during dev/build: only for security advisories.
  experimental: { agentUpgrade: "security" },
};

export default nextConfig;
