<template>
  <!-- Main Game Container -->
  <game-container>
    <section>
      <!-- Header -->
      <the-header title="Крестики-нолики" :subtitle="headerSubtitle">
        <template #badge>
          <badge title="Комфортная пауза 3×3" class="self-start" />
        </template>
      </the-header>

      <!-- Game Board -->
      <game-board
        :board="state.board"
        :winning-line="state.winningLine"
        :disabled="isDisabled"
        @on-cell="onPlayerMoveHandler"
      />
    </section>

    <!-- Game Sidebar -->
    <game-sidebar
      :current="state.current"
      :started="state.started"
      :active="state.active"
      :state-text="state.stateText"
      :timer-display="state.timerDisplay"
      :score="state.score"
      @on-start="onStartGame"
    />
  </game-container>

  <!-- End-Game Modal -->
  <game-modal
    :show="state.showModal"
    :title="state.modalTitle"
    :text="state.modalText"
    :promo-code="state.promoCode"
    :copy-success="state.copySuccess"
    :copy-status="state.copyStatus"
    :copy-lock="state.copyLock"
    @on-copy="onCopyPromo"
    @on-play="onPlayAgain"
    @on-close="onCloseModal"
  />
</template>

<script setup lang="ts">
import { PLAYER_TYPE, DIFFICULTY } from "~/enums";

const { user } = useAuth();

const {
  state,
  onStartGame,
  onPlayerMoveHandler,
  onPlayAgain,
  onCloseModal,
  onCopyPromo,
} = useTicTacToe(user.value?.difficulty ?? DIFFICULTY.MEDIUM);

const headerSubtitle: ComputedRef<string> = computed(() =>
  user.value?.username
    ? `Игрок: ${user.value.username}. Победите компьютер и получите промокод.`
    : "Вы играете X. Победите компьютер и получите промокод.",
);

const isDisabled: ComputedRef<boolean> = computed<boolean>(
  () =>
    !state.value.started ||
    !state.value.active ||
    state.value.current !== PLAYER_TYPE.USER,
);
</script>

<style scoped lang="scss">
.text-muted {
  color: #7a6f6c;
}

.opacity-65 {
  opacity: 0.65;
}
</style>
