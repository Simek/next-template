import { type NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  devIndicators: false,
  logging: {
    browserToTerminal: true,
  },
  experimental: {
    webpackBuildWorker: true,
    useLightningcss: true,
    prefetchInlining: true,
    turbopackGc: true,
    turbopackRustReactCompiler: true,
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
