/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Exact values pulled from the logo. See spec §4.
        'blue-primary': '#2785CF', // wordmark blue — headings, primary buttons, key actions
        'blue-sky': '#3499E7', // brighter accent — links, active states, audio controls
        'blue-tint': '#EAF4FC', // card & section backgrounds
        dawn: '#F5FAFE', // page background top (fades to white)
        gold: '#FDCD3D', // the sun — milestones, progress, celebratory moments ONLY
        ink: '#14293A', // body text — deep blue-charcoal, softer than pure black
        grey: '#5A6B78', // secondary text, captions
        emergency: '#D64541', // urgent red — the emergency button ONLY. The only red in the app.
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
      },
      keyframes: {
        'sun-rise': {
          '0%': { transform: 'translateY(8px) scale(0.96)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'sun-rise': 'sun-rise 700ms ease-out',
        'fade-in': 'fade-in 400ms ease-out',
      },
    },
  },
  plugins: [],
}
