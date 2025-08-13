/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)'],
        mono: ['var(--font-jetbrains-mono)'],
        display: ['var(--font-playfair)'],
      },
      colors: {
        // Mode clair
        primary: '#F86664',
        secondary: '#4E3DE4',
        accent: '#F7DC69',
        light: '#FAFAFA',
        card: '#FFFFFF',
        border: '#E0E0E0',
        textMain: '#333333',
        textMuted: '#888888',
        tagFreeBg: '#FEECEC',
        tagFreeText: '#F86664',
        sidebarBg: '#F4F4F4',
        ctaRed: '#F86664',
        ctaPurple: '#3D3BE4',
        
        // Mode sombre (existant)
        'accent-gold': '#FFD700',
        'accent-platinum': '#E5E4E2',
        'accent-violet': '#8B5CF6',
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'glass-light': '0 8px 32px 0 rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}