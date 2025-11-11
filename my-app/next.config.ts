import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  // Ensure Ionic/Stencil packages are transpiled for Next/SSR compatibility
  transpilePackages: ["@ionic/react", "@ionic/core", "ionicons"]
};

export default nextConfig;
