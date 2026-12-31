import { defineConfig } from 'rolldown';
import svelte from 'rollup-plugin-svelte';
import config from './svelte.config.js';

export default defineConfig({
  input: 'src/index.ts',
  output: { dir: 'dist', format: 'esm' },
  resolve: { conditionNames: ['svelte', 'browser', 'import', 'default'] },
  plugins: [svelte({ ...config, emitCss: false })],
});
