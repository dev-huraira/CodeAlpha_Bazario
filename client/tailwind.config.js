/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1677FF',
        primaryHover: '#0958D9',
        danger: '#FF4D4F',
        success: '#52C41A',
        accent: '#FA8C16',
        rating: '#FAAD14',
        bgPage: '#F5F5F5',
        bgCard: '#FFFFFF',
        textPrimary: '#1A1A1A',
        textSecondary: '#666666',
        textMuted: '#999999',
        borderCustom: '#E8E8E8',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif'
        ],
      },
      fontSize: {
        'muted': '12px',
        'body-sm': '13px',
        'body': '14px',
        'subtitle': '16px',
        'section': '18px',
        'page': '24px',
      },
      boxShadow: {
        'card': '0 1px 4px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
