/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: "#0F0E17",
          surface: "#181624",
          card: "#1E1B2E",
          line: "#2E2A3D",
        },
        spotlight: {
          DEFAULT: "#FF6B35",
          dim: "#CC4F1F",
        },
        marquee: {
          DEFAULT: "#F2C641",
        },
        mist: {
          DEFAULT: "#F4F4F6",
          muted: "#9A96A8",
        },
      },
      fontFamily: {
        display: ["'Anton'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "stage-glow":
          "radial-gradient(circle at 50% 0%, rgba(255,107,53,0.18), transparent 60%)",
      },
      borderRadius: {
        stub: "0.5rem",
      },
    },
  },
  plugins: [],
};
