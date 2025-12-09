import type { ITicTacToeState } from "./ITicTacToeState.interface";
import { DIFFICULTY } from "~/enums";

export interface IEngineOptions {
  onUpdate?: (next: ITicTacToeState) => void;
  difficulty?: DIFFICULTY;
}
