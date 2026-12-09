import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The production VM is too small to type-check the whole project inside
  // `next build` (it ran past the 45 min deploy limit). The deploy workflow
  // type-checks on GitHub's runner first and only then builds on the VM with
  // SKIP_TYPECHECK=1. Local and other builds still type-check as normal.
  typescript: {
    ignoreBuildErrors: process.env.SKIP_TYPECHECK === "1",
  },
  // Short URLs that were linked from the site (and may be bookmarked or linked
  // from elsewhere) but never had a page of their own.
  async redirects() {
    return [
      { source: "/sim", destination: "/sim-only-plans", permanent: false },
      { source: "/mobile", destination: "/ee-mobile-plans", permanent: false },
      { source: "/business", destination: "/business-solutions", permanent: false },
      { source: "/iot", destination: "/iot-&-connectivity-data-plans", permanent: false },
      { source: "/devices", destination: "/phone-equipment", permanent: false },
    ];
  },
};

export default nextConfig;
