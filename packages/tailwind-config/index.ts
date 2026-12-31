import { fileURLToPath } from 'node:url';
import { contentPath, skeleton } from '@skeletonlabs/skeleton/plugin';
import * as themes from '@skeletonlabs/skeleton/themes';
import type { Config } from 'tailwindcss';

const local = (glob: string) => fileURLToPath(new URL(glob, import.meta.url));

/** Where class names are used by the React exercises and by Skeleton's React components. */
export const reactContent = [local('../react/src/**/*.tsx'), contentPath(import.meta.url, 'react')];

/** Where class names are used by the Svelte exercises and by Skeleton's Svelte components. */
export const svelteContent = [
  local('../svelte/src/**/*.svelte'),
  contentPath(import.meta.url, 'svelte'),
];

/** Shared by all four sites, so that a visual difference comes from the framework. */
export const preset = {
  content: [],
  darkMode: 'media',
  plugins: [skeleton({ themes: [themes.cerberus] })],
} satisfies Config;
