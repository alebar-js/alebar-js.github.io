import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Pages from the previous version of the site.
    return ["/github", "/slack"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }));
  },
};

export default nextConfig;
