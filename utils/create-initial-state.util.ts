import { GAME_UI } from "~/constants";

import { PLAYER_TYPE, DIFFICULTY } from "~/enums";

import { ITicTacToeState } from "~/interfaces";

export const createInitialState = (
  difficulty: DIFFICULTY = DIFFICULTY.MEDIUM,
): ITicTacToeState => ({
  board: Array(9).fill("") as Array<PLAYER_TYPE | "">,
  score: { player: 0, computer: 0, draw: 0 },
  current: PLAYER_TYPE.USER,
  active: false,
  started: false,
  winningLine: [],
  stateText: GAME_UI.DEFAULT_INITIAL_TEXT,
  timerDisplay: GAME_UI.INITIAL_TIMER,
  showModal: false,
  modalTitle: "",
  modalText: "",
  promoCode: "",
  copyStatus: "",
  copySuccess: false,
  copyLock: false,
  difficulty,
});
