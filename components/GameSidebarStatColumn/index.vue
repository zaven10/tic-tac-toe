<template>
  <div
    class="bg-white border border-[#f2e8e5] rounded-xl p-3 text-center shadow-inner grid items-center grid-rows-[auto_1fr] h-36"
  >
    <span class="text-muted text-sm" v-text="title" />
    <span class="font-bold text-xl" v-text="data" />
  </div>
</template>

<script setup lang="ts">
import type { IGameSidebarStatColumnProps } from "./index.script";

defineProps<IGameSidebarStatColumnProps>();
</script>
