/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#012c32",
        foam: "#f7fbfa",
        mist: "#5f7679",
        line: "#dde6e5",
        seaglass: { DEFAULT: "#6fa8a8", soft: "rgba(111,168,168,0.18)", ink: "#2f6b6e" },
        lagoon: { DEFAULT: "#7ba7c2", soft: "rgba(123,167,194,0.18)", ink: "#3d6680" },
        seafoam: { DEFAULT: "#8dbfae", soft: "rgba(141,191,174,0.18)", ink: "#2f6b57" },
        // Laranja de boia: só para ação e destaque. Em texto sobre fundo claro, usar buoy-ink.
        buoy: { DEFAULT: "#f28a4e", light: "#f7a573", soft: "rgba(242,138,78,0.16)", ink: "#a94a1c" },
        tide: { DEFAULT: "#9bb4d4", soft: "rgba(155,180,212,0.18)", ink: "#44618a" },
      },
      fontFamily: {
        sans: ['"Geist"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
}
