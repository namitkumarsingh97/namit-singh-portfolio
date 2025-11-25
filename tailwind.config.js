/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "Inter", "sans-serif"],
        body: ["Inter", "Space Grotesk", "sans-serif"],
      },
      colors: {
        cyber: "#7f5af0",
        night: "#0b1021",
        neoblue: "#2cb9ff",
        neon: "#61f4de",
        dusk: "#181b34",
      },
      backgroundImage: {
        grid: "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 0), linear-gradient(180deg, rgba(255,255,255,0.04) 1px, transparent 0)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulsefast: "pulsefast 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
        pulsefast: {
          "0%, 100%": { opacity: 0.4 },
          "50%": { opacity: 1 },
        },
      },
      boxShadow: {
        glow: "0 0 40px rgba(130, 155, 255, 0.35)",
      },
    },
  },
  plugins: [],
};
