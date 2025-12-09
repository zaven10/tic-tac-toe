import { PLAYER_TYPE } from "~/enums";

import type { IScore } from "~/interfaces";

export interface IGameSidebarProps {
  current: PLAYER_TYPE;
  started: boolean;
  active: boolean;
  stateText: string;
  timerDisplay: string;
  score: IScore;
}

export interface IEmits {
  (e: "onStart"): void;
}

interface ISidebarRow {
  title: string;
  subtitle: string;
  class?: string;
}

interface IStatColumn {
  title: string;
  data: string | number;
}

export const useGameSidebarComponent = (props: IGameSidebarProps) => {
  const { started, active, current, stateText, timerDisplay, score } =
    toRefs(props);

  const { user } = useAuth()

  const rows: ComputedRef<ISidebarRow[]> = computed<ISidebarRow[]>(() => [
    {
      title: "Текущий ход",
      subtitle: started.value && active.value ? user.value.username : "—",
      class: "text-accent flex items-center gap-2",
    },
    {
      title: "Статус партии",
      subtitle: stateText.value,
    },
    {
      title: "Время партии",
      subtitle: timerDisplay.value,
    },
  ]);

  const cols: ComputedRef<IStatColumn[]> = computed<IStatColumn[]>(() => [
    {
      title: "Победы",
      data: score.value.player,
    },
    {
      title: "Поражения",
      data: score.value.computer,
    },
    {
      title: "Ничьи",
      data: score.value.draw,
    },
  ]);

  const btnData: ComputedRef<{ text: string; class: string }> = computed(
    () => ({
      text: started.value ? "Рестарт" : "Старт",
      class: "",
    }),
  );

  return {
    rows,
    cols,
    btnData,
  };
};
