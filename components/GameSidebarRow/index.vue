<template>
  <div class="flex items-center justify-between gap-3">
    <span class="text-sm text-muted" v-text="title" />
    <span :class="['font-bold', $attrs.class]" v-text="subtitle" />
  </div>
</template>

<script setup lang="ts">
import type { IGameSidebarRowProps } from "./index.script";

defineProps<IGameSidebarRowProps>();
</script>
