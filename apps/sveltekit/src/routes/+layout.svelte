<script lang="ts">
  import '@repo/tailwind-config/styles.css';

  let { children } = $props();
</script>

<main class="mx-auto max-w-2xl space-y-6 p-8">
  <a href="/" class="anchor">Advent of Svelte</a>
  {@render children()}
</main>
