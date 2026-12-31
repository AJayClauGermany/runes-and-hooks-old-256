import type { Component } from 'svelte';
import Day00 from './day-00/index.svelte';

export const days: Record<string, Component> = {
  'day-00': Day00,
};
