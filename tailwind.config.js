/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tealgrid: {
          base: '#050a0e',
          panel: '#0b131b',
          card: '#121e2a',
          teal: '#0d9488',
          mint: '#10b981',
          amber: '#f59e0b',
          rose: '#f43f5e',
          border: '#1e2f40',
          text: '#f8fafc',
          muted: '#94a3b8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
