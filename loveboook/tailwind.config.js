/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        script: ['"Dancing Script"', "cursive"]
      },
      colors: {
        page: {
          bg: "#FAF7F3",
          border: "#E6DCCF",
          lines: "#EDE3D8"
        }
      },
      boxShadow: {
        page: "0 12px 28px rgba(0,0,0,0.12)"
      }
    }
  },
  plugins: []
};
