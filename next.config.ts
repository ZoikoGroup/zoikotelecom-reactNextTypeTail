import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
