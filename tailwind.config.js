/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10151B",
        ink2: "#161D26",
        parchment: "#F6F3EC",
        brass: "#C9A15A",
        brassLight: "#E4C688",
        teal: "#1F3A3D",
        line: "#2A333D",
        muted: "#9AA3AD",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(201,161,90,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,161,90,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
