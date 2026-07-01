/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0E1116", // page background
        panel: "#161A21", // raised surfaces / cards
        panel2: "#1E232C", // inputs, nested surfaces
        line: "#2A303B", // hairline borders
        cream: "#ECEDEF", // primary text on dark
        muted: "#9AA3B2", // secondary text
        gold: {
          DEFAULT: "#E5B567",
          300: "#F0CD8E",
          600: "#C9A24B",
        },
      },
      fontFamily: {
        display: [
          "var(--font-sora)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        reg: ["0.9375rem", { lineHeight: "1.4rem" }],
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      boxShadow: {
        panel:
          "inset 0 1px 0 0 rgba(255,255,255,0.03), 0 18px 40px -20px rgba(0,0,0,0.75)",
        gold: "0 14px 40px -14px rgba(229,181,103,0.40)",
      },
      gridTemplateColumns: {
        fluid: "repeat(auto-fit,minmax(15rem,1fr))",
      },
    },
  },
  plugins: [],
};
