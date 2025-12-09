<template>
  <aside
    class="bg-gradient-to-br from-white to-[#f9f3f2] border border-[#f2e8e5] rounded-2xl p-5 grid gap-10 items-center select-none"
  >
    <!-- Game Info Rows -->
    <div class="grid gap-7">
      <game-sidebar-row
        v-for="(row, idx) in rows"
        :key="`row-${idx}`"
        :title="row.title"
        :subtitle="row.subtitle"
        :class="row?.class ?? ''"
      />
    </div>

    <!-- Score Statistics -->
    <div class="grid grid-cols-3 gap-2">
      <game-sidebar-stat-column
        v-for="(col, idx) in cols"
        :key="`col-${idx}`"
        :title="col.title"
        :data="col.data"
      />
    </div>

    <!-- Action Section -->
    <div class="self-end grid gap-4">
      <button
        class="rounded-lg w-full h-12 bg-gradient-to-br from-accent to-[#ef5474] text-white shadow-[0_10px_24px_rgba(242,107,131,0.2)] font-medium transition-colors hover:opacity-90"
        @click="$emit('onStart')"
      >
        <span v-text="btnData.text" />
      </button>

      <p class="text-sm text-muted leading-relaxed">
        Подсказка: занимайте центр, следите за углами и не забывайте отдыхать
        между ходами.
      </p>
    </div>
  </aside>
</template>

<script setup lang="ts">
import {
  useGameSidebarComponent,
  type IEmits,
  type IGameSidebarProps,
} from "./index.script";

const props = defineProps<IGameSidebarProps>();
defineEmits<IEmits>();

const { rows, cols, btnData } = useGameSidebarComponent(props);
</script>
