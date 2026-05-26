/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        moss: "#0f3f2d",
        forest: "#0f5238",
        leaf: "#2d6a4f",
        mint: "#e8fff0",
        mist: "#f6fbf6",
        sage: "#c6f2da",
        linen: "#fffaf0",
        solar: "#f4c430",
        ink: "#052016",
      },
      fontFamily: {
        display: ["Hanken Grotesk", "Inter", "system-ui", "sans-serif"],
        body: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 60px -28px rgba(15, 82, 56, 0.32)",
        card: "0 18px 45px -32px rgba(5, 32, 22, 0.35)",
      },
    },
  },
  plugins: [],
};
