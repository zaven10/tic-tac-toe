import type { OnTimerUpdate } from "~/interfaces";

export class Timer {
  private static readonly TIMER_INTERVAL_MS = 1000;
  private static readonly TIME_PADDING = 2;

  private timerHandle: ReturnType<typeof setInterval> | null = null;
  private startTime: number = 0;
  private readonly onUpdate: OnTimerUpdate;

  constructor(onUpdate: OnTimerUpdate = () => {}) {
    this.onUpdate = onUpdate;
  }

  public start(): void {
    this.stop(); // Ensure previous timer is cleaned up

    this.startTime = Date.now();

    this.timerHandle = setInterval(() => {
      const elapsedMs = Date.now() - this.startTime;
      const totalSeconds = Math.floor(elapsedMs / 1000);

      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;

      const timerDisplay = `${String(minutes).padStart(Timer.TIME_PADDING, "0")}:${String(seconds).padStart(Timer.TIME_PADDING, "0")}`;

      this.onUpdate({ timerDisplay });
    }, Timer.TIMER_INTERVAL_MS);
  }

  public stop(): void {
    if (this.timerHandle) {
      clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
  }

  public dispose(): void {
    this.stop();
  }
}
