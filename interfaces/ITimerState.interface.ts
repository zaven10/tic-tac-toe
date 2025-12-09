export interface ITimerState {
  timerDisplay: string;
}

export type OnTimerUpdate = (state: ITimerState) => void;
