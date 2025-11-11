/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        lexend: ["Lexend Deca", "sans-serif"],
        opendyslexic: ["OpenDyslexic", "sans-serif"],
        verdana: ["Verdana", "sans-serif"],
      },
      colors: {
        dyslexia: {
          cream: "#FAF8F2",
          sepia: "#FDF6E3",
          offwhite: "#FAFAFA",
          text: "#333333",
          primary: "#4A90E2",
          success: "#52C41A",
          warning: "#FAAD14",
          danger: "#F5222D",
        },
      },
      spacing: {
        "letter-spacing": "0.3em",
      },
      lineHeight: {
        dyslexia: "1.8",
      },
    },
  },
  plugins: [],
};
