import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files, so the site runs on ordinary hosting (WhoGoHost) as well as Vercel
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
