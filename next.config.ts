import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: [
    "**.run.app",
    "**.aistudio.google.com",
    "aistudio.google.com",
    "**.googleusercontent.com",
    "**.google.com",
    "**.cloudshell.dev",
    "localhost",
    "127.0.0.1",
  ],
  async rewrites() {
    return [
      { source: "/about.html", destination: "/about" },
      { source: "/website-privacy.html", destination: "/website-privacy" },
      { source: "/privacy.html", destination: "/privacy" },
    ];
  },
};

export default nextConfig;
