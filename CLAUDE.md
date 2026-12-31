# Runes and hooks

React 19 and Svelte 5 compared as they were at the end of 2024. Read `README.md` first.

- **Write what was idiomatic in December 2024.** Check the documentation of the pinned version, not
  today's. A later API or pattern makes the comparison wrong even where it works.
- **Never install `@latest` or a bare name.** Take the minor that was current on 2024-12-31, at its
  last patch, and add it to the catalog in `pnpm-workspace.yaml`; packages refer to it as `catalog:`.
- Tailwind is version 3 (`tailwind.config.ts`, `@tailwind` directives).
- React: function components, no `forwardRef`, no manual `useMemo` or `useCallback` (React Compiler
  is on).
- Svelte: runes, snippets and `onclick`; no `export let`, `$:`, slots, `on:click`, or stores for
  local state.
- Both versions of an exercise have the same props, markup and Tailwind classes, so that what differs
  is the framework.
- An exercise is written once, in `packages/react` and `packages/svelte`. The sites only show it.
- Link to the Advent of Svelte challenges; do not copy their text or data here. Their repository is
  GPL-3.0.

Before finishing, run `pnpm format:check` and
`pnpm turbo run lint check-types test build build:farm`. A build that passes is not proof here:
several bundler faults showed only in a browser, so open the page too, in dev and built.
