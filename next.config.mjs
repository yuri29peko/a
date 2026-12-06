import { networkInterfaces } from "node:os";

const localAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((entry) => entry && entry.family === "IPv4" && !entry.internal)
  .map((entry) => entry.address);

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["127.0.0.1", ...localAddresses],
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  output: process.env.STATIC_EXPORT === "true" ? "export" : undefined,
  trailingSlash: true,
  images: { unoptimized: process.env.STATIC_EXPORT === "true" },
};

export default nextConfig;
