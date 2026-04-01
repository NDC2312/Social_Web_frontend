/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "bg-header-d": "#1e1e1e",
        "bg-light": "#f0f2f5",
        "bg-sky": "#228ee5",
        "bg-search": "#616161",
        "bg-body": "#201c1c",
        orange: "#f89b28",
        primary: "#fe592a",
      },
      backgroundImage: {
        "orange-button":
          "linear-gradient(114.88deg, #fe592a 0%, #e93013 97.15%)",
      },
    },
  },
  plugins: [],
};
