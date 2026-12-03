/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { ink: "#000000", crimson: "#E61E32", steel: "#B3B3B3", snow: "#FFFFFF" },
      fontFamily: { display: ["var(--font-sora)", "sans-serif"], body: ["var(--font-inter)", "sans-serif"] },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        rise: { "0%": { opacity: 0, transform: "translateY(110%)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        glow: { "0%,100%": { opacity: 0.55 }, "50%": { opacity: 0.9 } },
      },
      animation: { marquee: "marquee 28s linear infinite", rise: "rise .9s cubic-bezier(.2,.8,.2,1) both", glow: "glow 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
