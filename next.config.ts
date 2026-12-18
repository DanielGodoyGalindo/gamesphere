import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // https://nextjs.org/docs/app/api-reference/components/image?utm_source=chatgpt.com#remotepatterns
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.rawg.io",
      },
    ],
  }
};

export default nextConfig;
