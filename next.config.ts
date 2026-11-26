import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pg использует Node.js-сокеты и должен выполняться на сервере.
  serverExternalPackages: ["pg"],
};

export default nextConfig;
