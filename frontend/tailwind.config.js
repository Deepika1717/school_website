/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#003366',
        secondary: '#2563EB',
        accent: '#87CEEB',
        background: '#F8FAFC',
        card: '#FFFFFF',
        'text-dark': '#1a1a1a',
        'text-light': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px 0 rgba(0,51,102,0.08)',
        'card-hover': '0 8px 32px 0 rgba(0,51,102,0.16)',
      },
    },
  },
  plugins: [],
};
