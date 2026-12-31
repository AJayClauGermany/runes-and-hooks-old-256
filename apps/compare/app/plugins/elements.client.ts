// Imported separately so that each framework gets a chunk of its own, and its size can be seen.
export default defineNuxtPlugin(() => {
  void import('@repo/elements-react');
  void import('@repo/elements-svelte');
});
