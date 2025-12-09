import { PLAYER_TYPE, STATUS } from "~/enums";

export interface IGameState {
  board: PLAYER_TYPE[];
  current: PLAYER_TYPE;
  active: boolean;
  started: boolean;
  winningLine: number[];
  result: STATUS;
}
