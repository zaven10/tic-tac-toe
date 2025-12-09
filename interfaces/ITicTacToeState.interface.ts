import { PLAYER_TYPE, DIFFICULTY } from "~/enums";

import type { IScore } from "./IScore.interface";

export interface ITicTacToeState {
  board: Array<PLAYER_TYPE | "">;
  score: IScore;
  current: PLAYER_TYPE;
  active: boolean;
  started: boolean;
  winningLine: number[];
  stateText: string;
  timerDisplay: string;
  showModal: boolean;
  modalTitle: string;
  modalText: string;
  promoCode: string;
  copyStatus: string;
  copySuccess: boolean;
  copyLock: boolean;
  difficulty: DIFFICULTY;
}
