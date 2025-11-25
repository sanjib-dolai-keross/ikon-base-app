import type { NextConfig } from "next";
console.log("process.env.URL_PREFIX");
console.log(process.env.URL_PREFIX);

const nextConfig: NextConfig = {
  /* config options here */
  // basePath: "/web/portal/",
  basePath: process.env.URL_PREFIX || "",
  // assetPrefix: process.env.EXTENDED_URL || "",
  trailingSlash: true,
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
    // domains: [process.env?.IKON_DOMAIN || ""],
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
  // output: "standalone",
  // output: "export",
};

export default nextConfig;

// import type { NextConfig } from "next";
// console.log("process.env.EXTENDED_URL");
// console.log(process.env.EXTENDED_URL);

// const nextConfig: NextConfig = {
//   trailingSlash: true,
//   typescript: {
//     ignoreBuildErrors: true,
//   },
//   eslint: {
//         ignoreDuringBuilds: true,
//   },
//   experimental: {
//     serverActions: {
//       bodySizeLimit: "50mb",
//     },
//   },
//   images: {
//     domains: [process.env?.IKON_DOMAIN || ""],
//   },
//   env: {
//     IKON_DOMAIN: process.env.IKON_DOMAIN,
//     IKON_BASE_URL: process.env.IKON_BASE_URL,
//     NEXT_PORT: process.env.NEXT_PORT,
//     NEXT_BASE_PATH: process.env.NEXT_BASE_PATH,
//   },
//   // output: "standalone",
//   // output: "export",
// };

// export default nextConfig;
