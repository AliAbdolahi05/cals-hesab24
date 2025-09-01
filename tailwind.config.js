
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: { vazir: ['Vazirmatn', 'ui-sans-serif', 'system-ui'] },
      colors: { brand: { DEFAULT: '#8b5cf6' } },
      boxShadow: { glass: '0 10px 30px rgba(0,0,0,0.18)' }
    }
  },
  plugins: [],
}
