import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** The directory a package's own dependencies are linked into, under pnpm. */
const dependenciesOf = (name: string) => {
  const real = realpathSync(fileURLToPath(new URL(`./node_modules/${name}`, import.meta.url)));
  return real.slice(0, -name.length - 1);
};

export default defineNuxtConfig({
  compatibilityDate: '2024-12-31',
  future: { compatibilityVersion: 4 },
  builder: 'rspack',
  // The Rspack builder looks for its loaders, and for what Nuxt's own files import, as if they
  // were hoisted. pnpm does not hoist them, so say where they are.
  modulesDir: [dependenciesOf('nuxt'), dependenciesOf('@nuxt/rspack-builder')],
  hooks: {
    // In dev, Nuxt reads only `server.mjs` from Rspack's output, so a page in a chunk of its own
    // cannot be rendered. Keep the server in one file.
    'rspack:config': (configs) => {
      const server = configs.find((config) => config.name === 'server');
      if (server?.output) server.output.asyncChunks = false;
    },
  },
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: { cssPath: '@repo/tailwind-config/styles.css', viewer: false },
  // The elements are built already. Without this, auto-imports find a variable named `h` in React's
  // bundle and import Vue's `h` beside it.
  imports: { transform: { exclude: [/\/packages\/elements-/] } },
  build: { transpile: ['@repo/exercises'] },
  vue: {
    compilerOptions: { isCustomElement: (tag) => /^(react|svelte)-day-/.test(tag) },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      bodyAttrs: { 'data-theme': 'cerberus' },
      link: [{ rel: 'icon', href: 'data:,' }],
      title: 'React and Svelte, side by side',
    },
  },
});
