<template>
  <div class="grid grid-cols-3 gap-3 mt-3">
    <button
      v-for="(mark, idx) in board"
      :key="`board-cell-${idx}`"
      :class="[
        'relative aspect-square rounded-2xl border border-[#f2e8e5] bg-gradient-to-br from-white to-[#f9f3f2] text-5xl font-bold shadow-inner transition-transform duration-150',
        ...classes(mark, idx),
      ]"
      @click="$emit('onCell', idx)"
    >
      <span v-text="marker(mark)" />
    </button>
  </div>
</template>

<script setup lang="ts">
import {
  type IGameBoardProps,
  type IEmits,
  useGameBoardComponent,
} from "./index.script";

const props = defineProps<IGameBoardProps>();

defineEmits<IEmits>();

const { classes, marker } = useGameBoardComponent(props);
</script>
