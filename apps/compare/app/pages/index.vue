<script setup lang="ts">
import { exercises } from '@repo/exercises';
</script>

<template>
  <div class="space-y-6">
    <h1 class="h1">React and Svelte as web components</h1>
    <ol class="space-y-2">
      <li
        v-for="{ slug, day, title, ready } in exercises"
        :key="slug"
        :class="{ 'opacity-50': !ready }"
      >
        {{ day }}.
        <NuxtLink v-if="ready" :to="`/day/${slug}`" class="anchor">{{ title }}</NuxtLink>
        <template v-else>{{ title }}</template>
      </li>
    </ol>
  </div>
</template>
