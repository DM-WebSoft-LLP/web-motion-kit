/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,js}"],
  theme: {
    extend: {
      colors: {
        ink: "#07070b",
        panel: "#0e0e16",
        line: "#1d1d2b",
        accent: "#7c6cff",
        accent2: "#36e2c4",
        muted: "#9a9ab0",
      },
      fontFamily: {
        display: ["Space Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontWeight: {
        400: "400",
        500: "500",
        600: "600",
        700: "700",
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
