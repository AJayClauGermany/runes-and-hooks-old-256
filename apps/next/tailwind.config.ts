import { preset, reactContent } from '@repo/tailwind-config';
import type { Config } from 'tailwindcss';

export default {
  presets: [preset],
  content: ['./app/**/*.tsx', ...reactContent],
} satisfies Config;
