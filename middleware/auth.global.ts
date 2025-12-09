import { defineNuxtRouteMiddleware, navigateTo } from "nuxt/app";

export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated } = useAuth();

  const isAuthPage = to.path === "/auth";

  if (isAuthPage && isAuthenticated.value) {
    return navigateTo("/");
  }

  if (!isAuthPage && !isAuthenticated.value) {
    return navigateTo("/auth");
  }
});
