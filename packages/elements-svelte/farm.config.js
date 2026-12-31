import { readFile } from 'node:fs/promises';
import { defineConfig } from '@farmfe/core';
import svelte from 'rollup-plugin-svelte';
import config from './svelte.config.js';

/** By default Farm keeps Vite plugins away from node_modules, where Skeleton's components are. */
const withDependencies = (vitePlugin) => () => ({ vitePlugin, filters: ['\\.svelte(\\.js)?$'] });

export default defineConfig({
  compilation: {
    input: { index: './src/index.ts' },
    output: { path: 'dist-farm', targetEnv: 'library-browser', format: 'esm' },
    resolve: { conditions: ['svelte', 'browser', 'import', 'default'] },
    // Farm's library output refers to its own chunks by names a browser cannot resolve: emit one file.
    partialBundling: { enforceResources: [{ name: 'index', test: ['.+'] }] },
    persistentCache: false,
  },
  vitePlugins: [
    // Farm reads only the file types it knows, where Vite and Rolldown read any.
    withDependencies({
      name: 'read-svelte-files',
      load(id) {
        if (id.endsWith('.svelte')) return readFile(id, 'utf8');
      },
    }),
    withDependencies(svelte({ ...config, emitCss: false })),
  ],
});
