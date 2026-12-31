<!-- Without a shadow root the element renders into the light DOM, where the page's Tailwind applies. -->
<svelte:options
  customElement={{
    tag: 'svelte-day-00',
    shadow: 'none',
    props: { label: { type: 'String' }, max: { type: 'Number' } },
  }}
/>

<script lang="ts">
  import Day00 from '@repo/svelte/day-00';
  import type { ComponentProps } from 'svelte';

  let { label, max }: ComponentProps<typeof Day00> = $props();
</script>

<Day00 {label} {max} />
