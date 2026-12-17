import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  // The private preview lives under a sub-path, so its build loads scripts relative to the page.
  assetPrefix: process.env.NEXT_PUBLIC_REL === "1" ? "." : undefined,
};

export default config;
