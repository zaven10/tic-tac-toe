<template>
  <div class="w-full max-w-xl">
    <div
      class="bg-white border border-[#f2e8e5] shadow-[0_20px_60px_rgba(47,42,40,0.04)] rounded-2xl p-8 md:p-10 grid gap-8"
    >
      <div class="grid gap-2">
        <p class="text-sm uppercase tracking-[0.2em] text-accent font-semibold">
          Авторизация
        </p>
        <h1 class="text-3xl md:text-4xl font-bold text-[#2f2a28]">
          Введите имя игрока
        </h1>
        <p class="text-muted text-base">
          Мы сохраним его в cookie, чтобы сразу перейти к партии в следующий
          раз.
        </p>
      </div>

      <form class="grid gap-4" @submit.prevent="onSubmit">
        <label
          class="grid gap-2 text-sm font-medium text-[#2f2a28]"
          for="username"
        >
          Имя
          <div class="relative">
            <input
              v-model.trim="state.username"
              :disabled="state.pending"
              type="text"
              autocomplete="off"
              inputmode="text"
              class="w-full h-12 rounded-xl border border-[#e7dbd7] px-4 pr-12 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition"
              placeholder="Например, Гроссмейстер"
            />
            <span
              class="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted"
              >X / O</span
            >
          </div>
        </label>

        <div class="grid gap-2">
          <label class="text-sm font-medium text-[#2f2a28]">
            Уровень сложности
          </label>
          <div class="grid grid-cols-3 gap-3">
            <button
              v-for="button in difficultyButtons"
              :key="button.value"
              type="button"
              @click="state.difficulty = button.value"
              :class="[
                'h-10 rounded-xl transition border-2 border-accent',
                getButtonClass(button.value),
              ]"
              :disabled="state.pending"
            >
              <span v-text="button.label"/>
            </button>
          </div>
        </div>

        <p
          v-if="state.error"
          class="text-sm text-red-500"
          v-text="state.error"
        />

        <button
          :disabled="state.pending"
          type="submit"
          class="h-12 rounded-xl bg-gradient-to-r from-accent to-[#ef5474] text-white font-semibold shadow-[0_10px_24px_rgba(242,107,131,0.25)] transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span v-if="!state.pending">Начать игру</span>
          <span v-else>Запускаем…</span>
        </button>
      </form>

      <p class="text-xs text-muted leading-relaxed">
        Совет: используйте короткое имя, чтобы сохранять промокоды с ним.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthPage } from "./index.script";

const { state, onSubmit, difficultyButtons, getButtonClass } = useAuthPage();
</script>
