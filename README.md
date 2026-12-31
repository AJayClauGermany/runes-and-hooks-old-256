# Runes and hooks

How close did Svelte 5 and React 19 come to each other when they were released? In late 2024, people
said runes made Svelte look like React. This repository checks: the same UI exercises, written
idiomatically in both, with the tools of the time.

The exercises are the 24 challenges of Svelte Society's
[Advent of Svelte 2023](https://advent.sveltesociety.dev/2023). Day 0 is ours, and only proves that
everything is wired up. **Days 1 to 24 are not started.**

## Run it

You need Node.js 22 and pnpm 9.15.9, which [Corepack](https://nodejs.org/api/corepack.html) can
provide.

```bash
corepack enable
pnpm install
pnpm dev
```

| Where                 | Address                 | Framework      | Bundler                                 | Shows                                  |
| --------------------- | ----------------------- | -------------- | --------------------------------------- | -------------------------------------- |
| `apps/next`           | <http://localhost:3000> | Next.js 15.1   | Turbopack in dev, webpack for the build | The React exercises                    |
| `apps/sveltekit`      | <http://localhost:5173> | SvelteKit 2.15 | Vite 6                                  | The Svelte exercises                   |
| `apps/docs`           | <http://localhost:4321> | Astro 5.1      | Vite 6                                  | Both as islands, with their source     |
| `apps/compare`        | <http://localhost:3001> | Nuxt 3.15      | Rspack 1.2                              | Both as web components, side by side   |
| `packages/elements-*` |                         | none           | Rolldown beta, and Farm 1.6             | The web components as standalone files |

Other commands: `pnpm build`, `pnpm build:farm`, `pnpm test`, `pnpm lint`, `pnpm check-types` and
`pnpm format`.

## Where things are

- `packages/exercises`: the calendar, and which days are ready.
- `packages/react`, `packages/svelte`: the exercises. Every site uses these; nothing is written twice.
- `packages/elements-react`, `packages/elements-svelte`: the same exercises as custom elements.
- `packages/tailwind-config`: the Skeleton theme and the styles all four sites share.
- `packages/eslint-config`, `packages/typescript-config`: shared settings.

## Add a day

For day 1, with day 0 as the pattern:

1. Write `packages/react/src/day-01/index.tsx` and `packages/svelte/src/day-01/index.svelte`, each
   with a test beside it, and add them to `days` in each package's `src/index.ts`.
2. Wrap them as elements in `packages/elements-react/src/day-01.ts` and
   `packages/elements-svelte/src/day-01.svelte`, and import those in each `src/index.ts`.
3. Describe the comparison in `apps/docs/src/content/days/day-01.mdx`.
4. Add `1` to `ready` in `packages/exercises/src/index.ts`. A test fails if either framework lacks a
   day that is ready.

## Versions

Each version is the minor release that was current at the end of 2024, at its last patch. They are all
in `pnpm-workspace.yaml`, which is also where a migration to a newer stack would start. A few of
Nuxt's own parts (`@nuxt/cli`, Rspack) are from January 2025, because Nuxt 3.15.4 asks for them.

- **Skeleton** is the v3 pre-release of 18 December 2024. Version 2 had no React package.
- **React Compiler** was a beta and a Babel plugin. It is on in every React build.
- **Next.js 15.1** has open critical security advisories. Move to the latest 15.5 patch before
  putting this on a public address.

## What the bundlers would and would not do

- **Farm** runs Vite's plugins but is not Vite, and SvelteKit and Astro both call Vite itself, so it
  cannot build either. It builds the web components instead, as a second opinion on Rolldown.
- **Turbopack** did not do production builds in Next.js 15.1.
- **Rspack in Nuxt** needs the workarounds commented in `apps/compare/nuxt.config.ts`. It has to stay
  at 1.2.2: by 1.2.8 it had renamed what this version of Nitro reads from its output.
- **Rolldown and Farm** cannot run React Compiler themselves, so Babel runs first.
- **Do not compare the sizes of the element bundles yet.** Skeleton's Svelte package brings in
  components that day 0 does not use, which makes the Svelte bundle look larger than it is.
