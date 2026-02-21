/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",         // Scans all HTML files in the root folder
    "./src/**/*.{js,ts}", // Also scans JS/TS files inside a src folder
    "./app/**/*.{js,ts,jsx,tsx,mdx}",   // For Next.js 'app' directory
    "./pages/**/*.{js,ts,jsx,tsx,mdx}", // For Next.js 'pages' directory
    "./components/**/*.{js,ts,jsx,tsx}",// For shared components
    "./src/**/*.{js,ts,jsx,tsx}",       // For standard React 'src' directory
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}