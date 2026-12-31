import svelte from 'eslint-plugin-svelte';
import ts from 'typescript-eslint';
import base from './base.js';

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...base,
  ...svelte.configs['flat/recommended'],
  ...svelte.configs['flat/prettier'],
  {
    files: ['**/*.svelte'],
    languageOptions: { parserOptions: { parser: ts.parser } },
  },
];
