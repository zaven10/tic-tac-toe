<template>
  <Transition name="fade">
    <div
      v-if="show"
      class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 py-8 z-20"
    >
      <div
        class="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl text-center grid gap-7"
      >
        <h2 class="text-3xl font-bold mb-2" v-text="title" />
        <p class="text-muted mb-3 text-lg mx-7" v-text="text" />

        <!-- Promo Code Section -->
        <div v-if="promoCode" class="space-y-3 mb-2">
          <div
            class="text-3xl font-bold tracking-[0.2em] text-accent"
            v-text="promoCode"
          />
          <div class="flex flex-col items-center gap-2">
            <button
              :class="
                copySuccess
                  ? 'bg-gradient-to-br from-accent2 to-[#66b795] shadow-[0_10px_24px_rgba(102,183,149,0.25)]'
                  : ''
              "
              :disabled="copyLock"
              class="rounded-lg bg-gradient-to-br from-accent to-[#ef5474] text-white shadow-[0_10px_24px_rgba(242,107,131,0.2)] w-[180px] transition-all h-10 text-sm"
              @click="$emit('onCopy')"
            >
              <span v-text="copySuccess ? 'Скопировано' : 'Скопировать код'" />
            </button>
            <p class="text-xs text-muted h-4" v-text="copyStatus" />
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="grid grid-cols-2 gap-2">
          <button
            class="rounded-lg bg-gradient-to-br from-accent to-[#ef5474] text-white h-10 text-sm font-medium transition-colors hover:opacity-90"
            @click="$emit('onPlay')"
          >
            Сыграть ещё
          </button>
          <button
            class="rounded-lg bg-[#eef7f3] text-accent2 border border-[rgba(121,199,167,0.35)] h-10 text-sm font-medium transition-colors hover:bg-[#e8f3ed]"
            @click="$emit('onClose')"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import type { IGameModalProps, IEmits } from "./index.script";

defineProps<IGameModalProps>();
defineEmits<IEmits>();
</script>

<style scoped lang="scss">
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
