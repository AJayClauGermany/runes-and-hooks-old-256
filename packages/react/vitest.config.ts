import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react({ babel: { plugins: ['babel-plugin-react-compiler'] } })],
  test: {
    environment: 'jsdom',
    globals: true,
    // Skeleton's build imports its own files without extensions, which Node does not resolve.
    server: { deps: { inline: ['@skeletonlabs/skeleton-react'] } },
  },
});
