/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1e3a8a",   // Deep blue
        success: "#16a34a",   // Green
        danger: "#dc2626",    // Red
        muted: "#6b7280"
      }
    }
  },
  plugins: [],
};
