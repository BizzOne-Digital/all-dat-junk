import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  redirects() {
    return [
      { source: "/get-a-quote", destination: "/book-online", permanent: true },
      { source: "/book", destination: "/book-online", permanent: true },
      { source: "/quote", destination: "/book-online", permanent: true },
    ];
  },
  partialPrefetching: true,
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
