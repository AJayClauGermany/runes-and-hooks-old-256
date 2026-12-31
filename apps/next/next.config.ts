import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The workspace packages ship their TypeScript source.
  transpilePackages: ['@repo/exercises', '@repo/react'],
  experimental: { reactCompiler: true },
};

export default nextConfig;
