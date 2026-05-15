/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        warm: {
          50: "#F5F0EB",
          100: "#EDE6DE",
          200: "#DDD3C7",
          300: "#C9BAA8",
          400: "#B5A08A",
        },
        charcoal: {
          DEFAULT: "#2D2D2D",
          light: "#5A5A5A",
          lighter: "#8A8A8A",
        },
        terracotta: {
          DEFAULT: "#C4704B",
          light: "#D4896A",
          dark: "#A85A38",
        },
        sage: {
          DEFAULT: "#8B9E7E",
          light: "#A8B89E",
          dark: "#6E8262",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'Georgia', 'serif'],
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        "slide-in": {
          "0%": { transform: "translateY(-12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-out": {
          "0%": { transform: "translateX(0)", opacity: "1" },
          "100%": { transform: "translateX(40px)", opacity: "0" },
        },
        "check-bounce": {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.25)" },
          "100%": { transform: "scale(1)" },
        },
        "fade-in-up": {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "slide-in": "slide-in 0.3s ease-out",
        "slide-out": "slide-out 0.25s ease-in forwards",
        "check-bounce": "check-bounce 0.3s ease-out",
        "fade-in-up": "fade-in-up 0.5s ease-out",
      },
    },
  },
  plugins: [],
};
