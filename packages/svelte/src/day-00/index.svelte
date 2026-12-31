<script lang="ts">
  import { Progress } from '@skeletonlabs/skeleton-svelte';

  interface Props {
    label?: string;
    max?: number;
  }

  let { label = 'Svelte', max = 10 }: Props = $props();

  let count = $state(0);
  const percent = $derived(Math.round((count / max) * 100));
</script>

<section class="card preset-filled-surface-100-900 space-y-4 p-6">
  <h2 class="h4">{label}</h2>
  <Progress value={percent} max={100}>
    {percent}%
  </Progress>
  <button
    type="button"
    class="btn preset-filled-primary-500"
    disabled={count >= max}
    onclick={() => count++}
  >
    {count} of {max}
  </button>
</section>
