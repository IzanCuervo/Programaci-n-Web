import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  //Next solo optimiza imágenes de webs que le digamos. 
  // Los pósters de Kitsu vienen de media.kitsu.app
  images: {
    remotePatterns: [{protocol: "https", hostname: "media.kitsu.app"}],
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
