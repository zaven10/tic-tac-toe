import { IAuthUser } from "~/interfaces";

import { DIFFICULTY } from "~/enums";

const USER_COOKIE_KEY = "ttt_username";

export const useAuth = () => {
  const cookie = useCookie<string | null>(USER_COOKIE_KEY, {
    sameSite: "lax",
    path: "/",
  });

  const user = useState<IAuthUser | null>("auth-user", () => {
    const username = (cookie.value ?? "").trim();

    return username ? { username } : null;
  });

  watch(cookie, (value: string) => {
    const normalized = (value ?? "").trim();

    user.value = normalized ? { username: normalized } : null;
  });

  const isAuthenticated = computed(() => Boolean(user.value?.username));

  const login = (rawUsername: string, difficulty?: string) => {
    const normalized = rawUsername.trim();

    if (!normalized) {
      throw new Error("Имя не может быть пустым");
    }

    cookie.value = normalized;

    user.value = {
      username: normalized,
      difficulty: (difficulty as DIFFICULTY) || undefined,
    };
  };

  const logout = () => {
    cookie.value = null;
    user.value = null;
  };

  return {
    user,
    isAuthenticated,
    login,
    logout,
  };
};
