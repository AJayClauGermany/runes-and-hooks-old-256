import { preset, reactContent, svelteContent } from '@repo/tailwind-config';
import type { Config } from 'tailwindcss';

export default {
  presets: [preset],
  content: ['./app/**/*.vue', ...reactContent, ...svelteContent],
} satisfies Config;
