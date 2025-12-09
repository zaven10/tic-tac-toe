/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app.vue",
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Quicksand", "Segoe UI", "sans-serif"],
      },
      colors: {
        accent: "#f26b83",
        accent2: "#79c7a7",
        panel: "#ffffff",
        bg: "#fdf8f6",
        muted: "#7a6f6c",
      },
      boxShadow: {
        card: "0 12px 30px rgba(242, 107, 131, 0.16)",
        soft: "0 10px 24px rgba(242, 107, 131, 0.15)",
      },
      keyframes: {
        winPulse: {
          "0%": { transform: "scale(1)" },
          "50%": {
            transform: "scale(1.05)",
            boxShadow: "0 14px 32px rgba(121, 199, 167, 0.3)",
          },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        winPulse: "winPulse 0.7s ease-in-out 2",
      },
    },
  },
  plugins: [],
};
