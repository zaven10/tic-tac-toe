export default defineNuxtConfig({
  devtools: {
    enabled: false,
  },
  devServer: {
    host: "0.0.0.0",
  },
  vite: {
    server: {
      allowedHosts: ["*"],
    },
  },
  runtimeConfig: {
    public: {
      telegramBotToken: process.env.NUXT_PUBLIC_TELEGRAM_BOT_TOKEN || '',
      telegramChatId: process.env.NUXT_PUBLIC_TELEGRAM_CHAT_ID || '',
    },
  },
  css: ["~/assets/css/tailwind.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  app: {
    head: {
      title: "Крестики-нолики",
      htmlAttrs: {
        lang: "ru",
      },
      link: [
        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Quicksand:wght@400;600;700&display=swap",
        },
      ],
    },
  },
});
