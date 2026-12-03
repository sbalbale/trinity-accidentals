import type { NextConfig } from "next";

/** Hosted Sanity Studio, where members edit the site's content */
const SANITY_STUDIO_URL =
  "https://www.sanity.io/@oG6kObAls/studio/z1gtt0ccx9y0waxnnuq822s9/default/structure";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      // Temporary (307) so the target can change without browsers caching it
      { source: "/admin", destination: SANITY_STUDIO_URL, permanent: false },
      {
        source: "/admin/:path*",
        destination: SANITY_STUDIO_URL,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
