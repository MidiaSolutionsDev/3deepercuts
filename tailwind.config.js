/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          900: "#2a241b",
          700: "#5c4e39",
          500: "#8f7b5a",
          100: "#ecebe6",
        },
        ink: { DEFAULT: "#111111", muted: "#475467" },
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-newsreader)"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
