import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true
  },
  transpilePackages: [
    "@finance-chatbot/auth",
    "@finance-chatbot/domain",
    "@finance-chatbot/mcp",
    "@finance-chatbot/orchestration",
    "@finance-chatbot/persistence",
    "@finance-chatbot/validation"
  ]
};

export default nextConfig;
