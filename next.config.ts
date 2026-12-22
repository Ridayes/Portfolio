import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Thumbnails of projects posted on X are loaded from X's image CDN.
    remotePatterns: ["amplify_video_thumb", "ext_tw_video_thumb", "media"].map((dir) => ({
      protocol: "https" as const,
      hostname: "pbs.twimg.com",
      pathname: `/${dir}/**`,
      search: "?format=jpg&name=medium",
    })),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
