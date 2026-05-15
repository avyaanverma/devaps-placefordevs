/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#00F5FF",
        secondary: "#BF00FF",
        tertiary: "#1E293B",
        neutral: "#121212",

        background: "#0F0F0F",
        surface: "#1A1A1A",
        border: "#2A2A2A",

        text: {
          primary: "#F8FAFC",
          secondary: "#94A3B8",
          muted: "#64748B",
        },
      },

      fontFamily: {
        headline: ["Geist", "sans-serif"],
        body: ["Geist", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },

      boxShadow: {
        glow: "0 0 20px rgba(0,245,255,0.25)",
      },
    },
  },

  plugins: [],
};