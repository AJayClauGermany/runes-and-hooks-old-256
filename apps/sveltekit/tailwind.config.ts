import { preset, svelteContent } from '@repo/tailwind-config';
import type { Config } from 'tailwindcss';

export default {
  presets: [preset],
  content: ['./src/**/*.{html,svelte}', ...svelteContent],
} satisfies Config;
