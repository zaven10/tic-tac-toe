import { PLAYER_TYPE } from "~/enums";

export interface IGameBoardProps {
  board: Array<PLAYER_TYPE | "">;
  winningLine: number[];
  disabled: boolean;
}

export interface IEmits {
  (e: "onCell", idx: number): void;
}

export const useGameBoardComponent = (props: IGameBoardProps) => {
  const { winningLine, disabled } = toRefs(props);

  const classes = (mark: PLAYER_TYPE | "", idx: number): string[] => {
    const classList = [
      mark === PLAYER_TYPE.COMPUTER ? "text-accent2" : "text-accent",

      disabled.value || mark
        ? "pointer-events-none opacity-65"
        : "hover:-translate-y-1 hover:shadow-soft hover:border-[rgba(242,107,131,0.5)]",
    ];

    if (winningLine.value.includes(idx)) {
      classList.push(
        "border-accent2 animate-winPulse shadow-[0_10px_28px_rgba(121,199,167,0.25)]",
      );
    }

    return classList;
  };

  const marker = (mark: PLAYER_TYPE | ""): string => {
    if (!mark) {
      return "";
    }

    return mark === PLAYER_TYPE.USER ? "X" : "O";
  };

  return {
    classes,
    marker,
  };
};
