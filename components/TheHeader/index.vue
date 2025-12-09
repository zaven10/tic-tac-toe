<template>
  <header class="flex items-center justify-between gap-3 mb-3">
    <div>
      <h1
        class="text-2xl md:text-3xl font-bold tracking-tight"
        v-text="title"
      />
      <p class="text-muted text-sm mt-1" v-text="subtitle" />
    </div>
    <slot name="badge" />
  </header>
</template>

<script setup lang="ts">
import type { ITheHeaderProps } from "./index.script";

defineProps<ITheHeaderProps>();
</script>
