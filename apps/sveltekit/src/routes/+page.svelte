<script lang="ts">
  import { exercises } from '@repo/exercises';
</script>

<svelte:head>
  <title>Advent of Svelte</title>
</svelte:head>

<h1 class="h1">Svelte 5</h1>
<ol class="space-y-2">
  {#each exercises as { slug, day, title, ready } (slug)}
    <li class:opacity-50={!ready}>
      {day}.
      {#if ready}<a href="/day/{slug}" class="anchor">{title}</a>{:else}{title}{/if}
    </li>
  {/each}
</ol>
