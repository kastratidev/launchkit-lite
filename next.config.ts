import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: `npm run build` writes a deployable site to `out/`.
  // Remove this line if you later add server features (API routes, auth, ...).
  output: "export",
  // next/image optimization needs a server; the template uses inline SVG only.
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
