import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import svelte from '@astrojs/svelte';
import tailwind from '@astrojs/tailwind';
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [
    mdx(),
    react({ babel: { plugins: ['babel-plugin-react-compiler'] } }),
    svelte(),
    tailwind({ applyBaseStyles: false }),
  ],
  vite: {
    // Skeleton's build imports its own files without extensions, which Node does not resolve.
    ssr: { noExternal: ['@skeletonlabs/skeleton-react'] },
    // Found only when a page is opened, these make Vite reload with a second copy of React.
    optimizeDeps: {
      include: [
        '@repo/react > @skeletonlabs/skeleton-react',
        '@repo/svelte > @skeletonlabs/skeleton-svelte',
      ],
    },
  },
});
