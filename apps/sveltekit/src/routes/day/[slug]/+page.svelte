<script lang="ts">
  import { days } from '@repo/svelte';

  let { data } = $props();
  const Day = $derived(days[data.exercise.slug]);
</script>

<svelte:head>
  <title>{data.exercise.title} · Advent of Svelte</title>
</svelte:head>

<h1 class="h2">{data.exercise.title}</h1>
<Day />
