import type { NextConfig } from "next";

// BASE_PATH is set for GitHub Pages project sites (e.g. "/lab-demo-site"). Leave empty on your own domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default config;
