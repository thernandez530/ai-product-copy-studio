import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0E1A16",
          900: "#132621",
          800: "#1D3A32",
          700: "#2A5248",
        },
        paper: {
          50: "#FBF9F4",
          100: "#F3EFE4",
        },
        signal: {
          DEFAULT: "#E8A23D",
          soft: "#F2C784",
        },
        line: "#2A5248",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
      },
    },
  },
  plugins: [],
};

export default config;
