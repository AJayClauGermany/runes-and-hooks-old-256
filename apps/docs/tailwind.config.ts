import { preset, reactContent, svelteContent } from '@repo/tailwind-config';
import type { Config } from 'tailwindcss';

export default {
  presets: [preset],
  content: ['./src/**/*.{astro,mdx}', ...reactContent, ...svelteContent],
} satisfies Config;
