import { PLAYER_TYPE, STATUS, DIFFICULTY } from "~/enums";

import { IEngineOptions, ITicTacToeState } from "~/interfaces";

import { chooseMove, emptyCells, findWinner } from "./ai.util";
import { generatePromoCode } from "./generate-promo-code.util";
import { createInitialState } from "./create-initial-state.util";

import { TelegramNotifier } from "./telegram-notifier.class";
import { Timer } from "./timer.class";

import { GAME_MODAL, GAME_TIMING, GAME_UI } from "~/constants";


export class TicTacToeEngine {
  private readonly onUpdate: (next: ITicTacToeState) => void;

  private readonly notifier: TelegramNotifier;

  private state: ITicTacToeState;
  private timer: Timer;
  private copyResetHandle: ReturnType<typeof setTimeout> | null = null;
  private computerMoveHandle: ReturnType<typeof setTimeout> | null = null;
  private modalDelayHandle: ReturnType<typeof setTimeout> | null = null;

  constructor(options: IEngineOptions = {}) {
    this.onUpdate = options.onUpdate ?? (() => {});

    this.notifier = new TelegramNotifier();

    this.timer = new Timer((timerState) => {
      this.publish(timerState);
    });

    this.state = createInitialState(options.difficulty ?? DIFFICULTY.MEDIUM);

    this.publish();
  }

  public get snapshot(): ITicTacToeState {
    return {
      ...this.state,
      board: [...this.state.board],
      score: { ...this.state.score },
      winningLine: [...this.state.winningLine],
    };
  }

  public startGame(): void {
    if (!this.state.started) {
      this.state.started = true;
    }

    this.resetGame();
  }

  public handlePlayerMove(idx: number): void {
    if (
      !this.state.active ||
      this.state.board[idx] ||
      this.state.current !== PLAYER_TYPE.USER
    ) {
      return;
    }

    this.state.board[idx] = PLAYER_TYPE.USER;
    this.state.current = PLAYER_TYPE.COMPUTER;
    this.state.active = false;

    this.publish();

    this.checkAfterMove(PLAYER_TYPE.USER);
  }

  public playAgain(): void {
    this.state.showModal = false;

    this.publish();

    this.startGame();
  }

  public closeModal(): void {
    this.state.showModal = false;

    this.publish();
  }

  public copyPromo(): void {
    if (!this.state.promoCode) {
      return;
    }

    this.state.copyLock = true;
    this.state.copyStatus = "";

    this.publish();

    navigator.clipboard
      .writeText(this.state.promoCode)
      .then(() => {
        this.state.copySuccess = true;
        this.state.copyStatus = "";

        if (this.copyResetHandle) {
          clearTimeout(this.copyResetHandle);
        }

        this.copyResetHandle = setTimeout(
          () => this.resetCopyButton(),
          GAME_TIMING.PROMO_CODE_RESET_DELAY,
        );

        this.publish();
      })
      .catch(() => {
        this.state.copyStatus = GAME_UI.COPY_ERROR_TEXT;
        this.publish();
      })
      .finally(() => {
        setTimeout(() => {
          this.state.copyLock = false;

          this.publish();
        }, GAME_TIMING.COPY_LOCK_DURATION);
      });
  }

  public dispose(): void {
    this.timer.dispose();

    this.clearAllTimeouts();
  }

  private resetGame(): void {
    this.state.board = Array(9).fill("") as Array<PLAYER_TYPE | "">;
    this.state.active = true;
    this.state.current = PLAYER_TYPE.USER;
    this.state.winningLine = [];
    this.state.stateText = GAME_UI.PLAYING_TEXT;
    this.state.timerDisplay = GAME_UI.INITIAL_TIMER;

    this.timer.start();
    this.resetCopyButton();

    this.publish();
  }

  private computerMove(): void {
    if (!this.state.active) {
      return;
    }

    const move = chooseMove(this.state.board, this.state.difficulty);

    this.state.board[move] = PLAYER_TYPE.COMPUTER;

    this.publish();

    this.checkAfterMove(PLAYER_TYPE.COMPUTER);
  }

  private checkAfterMove(symbol: PLAYER_TYPE): void {
    const winCombo = findWinner(this.state.board, symbol);

    if (winCombo) {
      this.handleWin(symbol, winCombo);

      return;
    }

    if (!emptyCells(this.state.board).length) {
      this.handleDraw();

      return;
    }

    if (symbol === PLAYER_TYPE.USER) {
      this.state.stateText = GAME_UI.COMPUTER_TURN_TEXT;

      this.publish();

      this.computerMoveHandle = setTimeout(() => {
        this.state.active = true;

        this.computerMove();
      }, GAME_TIMING.COMPUTER_MOVE_DELAY);
    } else {
      this.state.active = true;
      this.state.current = PLAYER_TYPE.USER;
      this.state.stateText = GAME_UI.USER_TURN_TEXT;

      this.publish();
    }
  }

  private handleWin(symbol: PLAYER_TYPE, winCombo: number[]): void {
    this.state.winningLine = winCombo;
    this.state.active = false;

    if (symbol === PLAYER_TYPE.USER) {
      this.state.score.player += 1;
      this.state.stateText = GAME_UI.USER_WIN_TEXT;

      this.state.promoCode = generatePromoCode();

      this.publish();

      this.endGame(
        STATUS.USER_WIN,
        this.state.promoCode,
        GAME_TIMING.END_GAME_MODAL_DELAY,
      );
    } else {
      this.state.score.computer += 1;
      this.state.stateText = GAME_UI.COMPUTER_WIN_TEXT;
      this.state.promoCode = "";

      this.publish();

      this.endGame(STATUS.COMPUTER_WIN, null, GAME_TIMING.END_GAME_MODAL_DELAY);
    }
  }

  private handleDraw(): void {
    this.state.active = false;
    this.state.score.draw += 1;
    this.state.stateText = GAME_UI.DRAW_TEXT;
    this.state.promoCode = "";

    this.publish();

    this.endGame(STATUS.DRAW);
  }

  private endGame(
    result: STATUS,
    promo?: string | null,
    delay: number = 0,
  ): void {
    this.state.active = false;

    this.timer.stop();

    const openModal = () => {
      this.state.showModal = true;
      this.state.copyStatus = "";

      this.resetCopyButton();

      switch (result) {
        case STATUS.USER_WIN:
          this.state.modalTitle = GAME_MODAL.WIN_TITLE;
          this.state.modalText = GAME_MODAL.WIN_MESSAGE;
          this.state.promoCode = promo ?? "";

          const winMessage = `🎉 **ПОБЕДА!** 🎉\n\n` +
            `👤 **Игрок:** ${this.state.score.player}\n` +
            `🤖 **Компьютер:** ${this.state.score.computer}\n` +
            `🤝 **Ничьи:** ${this.state.score.draw}\n\n` +
            `⏱️ **Время игры:** ${this.state.timerDisplay}\n` +
            `🎪 **Сложность:** ${this.state.difficulty}\n\n` +
            `🎁 **Промокод:** \`${promo ?? ""}\``;

          this.notifier.send(winMessage);

          break;

        case STATUS.COMPUTER_WIN:
          this.state.modalTitle = GAME_MODAL.LOSS_TITLE;
          this.state.modalText = GAME_MODAL.LOSS_MESSAGE;
          this.state.promoCode = "";

          const lossMessage = `😔 **ПРОИГРЫШ** 😔\n\n` +
            `👤 **Игрок:** ${this.state.score.player}\n` +
            `🤖 **Компьютер:** ${this.state.score.computer}\n` +
            `🤝 **Ничьи**: ${this.state.score.draw}\n\n` +
            `⏱️ **Время игры:** ${this.state.timerDisplay}\n` +
            `🎪 **Сложность:** ${this.state.difficulty}\n\n` +
            `💪 **Попробуй еще раз!**`;

          this.notifier.send(lossMessage);

          break;

        case STATUS.DRAW:
          this.state.modalTitle = GAME_MODAL.DRAW_TITLE;
          this.state.modalText = GAME_MODAL.DRAW_MESSAGE;
          this.state.promoCode = "";

          const drawMessage = `🤝 **НИЧЬЯ** 🤝\n\n` +
            `👤 **Игрок:** ${this.state.score.player}\n` +
            `🤖 **Компьютер:** ${this.state.score.computer}\n` +
            `🤝 **Ничьи:** ${this.state.score.draw}\n\n` +
            `⏱️ **Время игры:** ${this.state.timerDisplay}\n` +
            `🎪 **Сложность:** ${this.state.difficulty}\n\n` +
            `🎯 **Отличный результат!**`;

          this.notifier.send(drawMessage);

          break;
      }

      this.publish();
    };

    if (delay > 0) {
      this.modalDelayHandle = setTimeout(openModal, delay);
    } else {
      openModal();
    }
  }

  private resetCopyButton(): void {
    if (this.copyResetHandle) {
      clearTimeout(this.copyResetHandle);

      this.copyResetHandle = null;
    }

    this.state.copySuccess = false;
    this.state.copyLock = false;
    this.state.copyStatus = "";
  }

  private clearAllTimeouts(): void {
    if (this.copyResetHandle) {
      clearTimeout(this.copyResetHandle);

      this.copyResetHandle = null;
    }

    if (this.computerMoveHandle) {
      clearTimeout(this.computerMoveHandle);

      this.computerMoveHandle = null;
    }

    if (this.modalDelayHandle) {
      clearTimeout(this.modalDelayHandle);

      this.modalDelayHandle = null;
    }
  }

  private publish(partial?: Partial<ITicTacToeState>): void {
    if (partial) {
      this.state = { ...this.state, ...partial };
    }

    this.onUpdate(this.snapshot);
  }
}
