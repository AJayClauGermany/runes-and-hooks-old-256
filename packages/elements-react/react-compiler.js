import { transformAsync } from '@babel/core';

/** React Compiler was a Babel plugin only, so neither Rust bundler can run it by itself. */
export async function compileReact(code, filename) {
  const result = await transformAsync(code, {
    filename,
    babelrc: false,
    configFile: false,
    sourceMaps: true,
    parserOpts: { plugins: ['typescript', 'jsx'] },
    plugins: ['babel-plugin-react-compiler'],
  });
  return { code: result.code, map: result.map };
}
