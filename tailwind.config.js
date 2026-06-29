/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        void: "#080810",
        cosmic: "#0d0d1a",
        nebula: "#12122a",
        aurora: {
          cyan: "#00f5ff",
          purple: "#bf5af2",
          pink: "#ff2d78",
          green: "#34c759",
          gold: "#ffd60a",
        },
        glass: {
          white: "rgba(255,255,255,0.06)",
          border: "rgba(255,255,255,0.10)",
          hover: "rgba(255,255,255,0.10)",
        }
      },
      boxShadow: {
        glow: "0 0 30px rgba(0,245,255,0.3)",
        "glow-purple": "0 0 30px rgba(191,90,242,0.4)",
        "glow-pink": "0 0 30px rgba(255,45,120,0.4)",
        "glow-gold": "0 0 20px rgba(255,214,10,0.5)",
        glass: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
      },
      backdropBlur: {
        glass: "20px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulse_soft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        }
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        pulse_soft: "pulse_soft 2s ease-in-out infinite",
      }
    },
  },
  plugins: [],
};
