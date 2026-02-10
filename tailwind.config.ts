import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        racing: {
          black: "#0a0a0a",   // Preto "Pneu"
          carbon: "#171717",  // Cinza chumbo/Carbono
          red: "#ef4444",     // Vermelho Freio Brembo
          silver: "#e5e5e5",  // Prata Metálico
        },
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #202020 1px, transparent 1px), linear-gradient(to bottom, #202020 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;