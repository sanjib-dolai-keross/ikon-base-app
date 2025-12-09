import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: process.env.URL_PREFIX || "",
  trailingSlash: true,

  productionBrowserSourceMaps: false,

  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },

  images: {
    remotePatterns: [
      {
        protocol:
          (process.env?.IKON_DOMAIN_PROTOCOL as "http" | "https" | undefined) ||
          "http",
        hostname: process.env?.IKON_DOMAIN || "",
      },
    ],
  },

  env: {
    IKON_DOMAIN_PROTOCOL: process.env.IKON_DOMAIN_PROTOCOL,
    IKON_DOMAIN: process.env.IKON_DOMAIN,
    IKON_BASE_URL: process.env.IKON_BASE_URL,
    IKON_API_BASE_URL: process.env.IKON_API_BASE_URL,
    NEXT_PORT: process.env.NEXT_PORT,
    NEXT_BASE_PATH: process.env.NEXT_BASE_PATH,
    URL_PREFIX: process.env.URL_PREFIX,
    LOGIN_PAGE_PATH: process.env.LOGIN_PAGE_PATH,
  },

  publicRuntimeConfig: {
    NEXT_BASE_PATH:
      process.env.NEXT_BASE_PATH ||
      "https://ikoncloud-dev.keross.com/ikon-portal",
  },
};

export default nextConfig;
 