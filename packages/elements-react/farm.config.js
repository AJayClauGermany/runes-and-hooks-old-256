import { defineConfig } from '@farmfe/core';
import { compileReact } from './react-compiler.js';

export default defineConfig({
  compilation: {
    input: { index: './src/index.ts' },
    output: { path: 'dist-farm', targetEnv: 'library-browser', format: 'esm' },
    // Farm's library output refers to its own chunks by names a browser cannot resolve: emit one file.
    partialBundling: { enforceResources: [{ name: 'index', test: ['.+'] }] },
    persistentCache: false,
  },
  plugins: ['@farmfe/plugin-react'],
  vitePlugins: [
    {
      name: 'react-compiler',
      transform(code, id) {
        if (id.endsWith('.tsx')) return compileReact(code, id);
      },
    },
  ],
});
