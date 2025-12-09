<template>
  <span
    class="bg-[rgba(242,107,131,0.12)] text-accent font-bold text-xs px-4 py-2 rounded-full whitespace-nowrap"
    v-text="title"
  />
</template>

<script setup lang="ts">
import type { IBadgeProps } from "./index.script";

defineProps<IBadgeProps>();
</script>
