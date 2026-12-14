import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Tailwind is now processed by postcss.config.mjs, which works with BOTH
  // Turbopack and Webpack (the old Turbopack-only rule is removed).
};

export default nextConfig;
