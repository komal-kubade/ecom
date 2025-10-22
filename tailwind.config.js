module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#FF1493',
          cyan: '#00FFFF',
          purple: '#9D00FF',
          green: '#39FF14',
          yellow: '#FFFF00',
        }
      },
      boxShadow: {
        'neon-pink': '0 0 20px rgba(255, 20, 147, 0.8)',
        'neon-cyan': '0 0 20px rgba(0, 255, 255, 0.8)',
        'neon-green': '0 0 20px rgba(57, 255, 20, 0.8)',
      }
    },
  },
  plugins: [],
}