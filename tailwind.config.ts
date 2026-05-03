import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#bae0fd",
          300: "#7ccbfd",
          400: "#36b3fa",
          500: "#0c9aed",
          600: "#027bd4",
          700: "#0362ab",
          800: "#07528d",
          900: "#0c4574",
          950: "#082b4d",
        },
        sand: {
          50: "#fbf8f4",
          100: "#f5efe6",
          200: "#eadbc8",
          300: "#dec0a3",
          400: "#d0a07a",
          500: "#c4855a",
          600: "#b86e4a",
          700: "#99573d",
          800: "#7d4836",
          900: "#653c2f",
          950: "#371e18",
        },
        gold: {
          50: "#fffbeb",
          100: "#fff3c6",
          200: "#ffe588",
          300: "#ffd24a",
          400: "#ffbc20",
          500: "#f99a07",
          600: "#dd7302",
          700: "#b75006",
          800: "#943d0c",
          900: "#7a330d",
          950: "#461902",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "compass-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "plane-fly": {
          "0%": { transform: "translateX(-100%) translateY(20px)" },
          "100%": { transform: "translateX(100vw) translateY(-20px)" },
        },
        "ticket-print": {
          "0%": { transform: "translateY(-100%) scale(0.8)", opacity: "0" },
          "50%": { transform: "translateY(0%) scale(1.05)", opacity: "1" },
          "100%": { transform: "translateY(0%) scale(1)", opacity: "1" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(249, 154, 7, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(249, 154, 7, 0.6)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 3s ease-in-out infinite",
        "compass-spin": "compass-spin 20s linear infinite",
        "plane-fly": "plane-fly 3s ease-in-out",
        "ticket-print": "ticket-print 0.8s ease-out forwards",
        "draw-line": "draw-line 2s ease-out forwards",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
