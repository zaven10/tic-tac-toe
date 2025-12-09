import { useState } from "nuxt/app";

import type { ITicTacToeState } from "~/interfaces";

import { createInitialState, TicTacToeEngine } from "~/utils";
import { DIFFICULTY } from "~/enums";

export const useTicTacToe = (difficulty: DIFFICULTY = DIFFICULTY.MEDIUM) => {
  const state = useState<ITicTacToeState>(() => createInitialState(difficulty));

  const onUpdate = (next: ITicTacToeState): ITicTacToeState =>
    (state.value = next);

  const engine = new TicTacToeEngine({
    onUpdate,
    difficulty,
  });

  onUpdate(engine.snapshot);

  onBeforeUnmount(engine.dispose);

  return {
    state,
    onStartGame: () => engine.startGame(),
    onPlayerMoveHandler: (idx: number) => engine.handlePlayerMove(idx),
    onPlayAgain: () => engine.playAgain(),
    onCloseModal: () => engine.closeModal(),
    onCopyPromo: () => engine.copyPromo(),
  };
};
