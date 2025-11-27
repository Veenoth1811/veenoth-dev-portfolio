/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Enable class-based dark mode for next-themes
  darkMode: ["class"],

  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // 2. Register the CSS variables from layout.tsx
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        accent: "var(--accent)",
        secondary: "var(--secondary)",
        muted: "var(--muted)",
      },
    },
  },
  plugins: [],
};