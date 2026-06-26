import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "blog.getmetricflow.com",
      },
      {
        // Strapi sirve los uploads del blog por http en este entorno.
        protocol: "http",
        hostname: "blog.getmetricflow.com",
      },
    ],
  },
};

export default nextConfig;
