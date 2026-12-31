import { defineConfig } from 'rolldown';
import { compileReact } from './react-compiler.js';

export default defineConfig({
  input: 'src/index.ts',
  output: { dir: 'dist', format: 'esm' },
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [
    {
      name: 'react-compiler',
      transform(code, id) {
        if (id.endsWith('.tsx')) return compileReact(code, id);
      },
    },
  ],
});
