/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe6fe",
          200: "#bfd4fe",
          300: "#93b7fd",
          400: "#6090fa",
          500: "#3d6ef2",
          600: "#2a51e6",
          700: "#233fd1",
          800: "#2235a8",
          900: "#213184",
        },
      },
    },
  },
  plugins: [],
};
