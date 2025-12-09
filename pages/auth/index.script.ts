import { DIFFICULTY } from "~/enums";

export const useAuthPage = () => {
  const { login } = useAuth();

  const router = useRouter();

  const state = reactive({
    username: "",
    difficulty: DIFFICULTY.MEDIUM,
    error: "",
    pending: false,
  });

  const difficultyButtons = [
    { value: DIFFICULTY.EASY, label: "Легко" },
    { value: DIFFICULTY.MEDIUM, label: "Средне" },
    { value: DIFFICULTY.HARD, label: "Сложно" },
  ];

  const getButtonClass = (difficulty: DIFFICULTY) => state.difficulty === difficulty
      ? "bg-gradient-to-r from-accent to-[#ef5474] text-white !border-accent"
      : "bg-white text-[#2f2a28] border-[#e7dbd7] hover:border-accent";
    

  const onSubmit = async () => {
    state.error = "";

    if (state.pending) {
      return;
    }

    state.pending = true;

    try {
      login(state.username, state.difficulty);

      router.push("/");
    } catch (err) {
      state.error =
        err instanceof Error ? err.message : "Не удалось авторизоваться";
    } finally {
      state.pending = false;
    }
  };

  return {
    state,
    difficultyButtons,
    getButtonClass,
    onSubmit,
  };
};
