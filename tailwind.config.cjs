/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,jsx,js}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef4ff",
          100: "#e0e7ff",
          500: "#4f46e5",
          600: "#4338ca",
          700: "#3730a3"
        }
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(125,211,252,0.4), transparent 55%), radial-gradient(circle at bottom right, rgba(59,130,246,0.35), transparent 60%)"
      },
      boxShadow: {
        glass: "0 18px 45px rgba(15,23,42,0.18)"
      },
      borderRadius: {
        xl: "1rem"
      }
    }
  },
  plugins: []
};

