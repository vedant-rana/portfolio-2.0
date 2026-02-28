/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#020617",
        card: "#0F172A",
        "card-border": "#1E293B",
        accent: "#38BDF8",
        accent2: "#22C55E",
        text: "#E2E8F0",
        muted: "#94A3B8",
        "dark-700": "#1E293B",
        "dark-800": "#0F172A",
        "dark-900": "#020617",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-delayed": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "float-delayed": "float-delayed 4s ease-in-out infinite",
        "float-slow": "float 5s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
      },
      boxShadow: {
        glow: "0 0 20px rgba(56, 189, 248, 0.3)",
        "glow-lg": "0 0 40px rgba(56, 189, 248, 0.4)",
        "glow-accent": "0 0 30px rgba(56, 189, 248, 0.5)",
      },
    },
  },
  plugins: [],
};
