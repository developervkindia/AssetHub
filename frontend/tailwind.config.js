/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern vibrant blue/indigo theme with excellent contrast
        air: {
          // Primary Blue/Indigo (vibrant and clear)
          'primary-900': '#1E3A8A',
          'primary-800': '#1E40AF',
          'primary-700': '#1D4ED8',
          'primary-600': '#2563EB',
          'primary-500': '#3B82F6',
          'primary-400': '#60A5FA',
          'primary-300': '#93C5FD',
          'primary-200': '#BFDBFE',
          'primary-100': '#DBEAFE',
          'primary-50': '#EFF6FF',
          // Indigo Accent
          'indigo-900': '#312E81',
          'indigo-800': '#3730A3',
          'indigo-700': '#4338CA',
          'indigo-600': '#4F46E5',
          'indigo-500': '#6366F1',
          'indigo-400': '#818CF8',
          'indigo-300': '#A5B4FC',
          'indigo-200': '#C7D2FE',
          'indigo-100': '#E0E7FF',
          'indigo-50': '#EEF2FF',
          // Legacy purple support (mapped to indigo)
          'purple-900': '#312E81',
          'purple-800': '#3730A3',
          'purple-700': '#4338CA',
          'purple-600': '#4F46E5',
          'purple-500': '#6366F1',
          'purple-400': '#818CF8',
          'purple-300': '#A5B4FC',
          'purple-200': '#C7D2FE',
          'purple-100': '#E0E7FF',
          // Dark backgrounds
          'blue-900': '#0F172A',
          'blue-800': '#1E293B',
          'blue-700': '#334155',
          'blue-600': '#475569',
          'blue-500': '#64748B',
          'blue-400': '#94A3B8',
          'blue-300': '#CBD5E1',
          'blue-200': '#E2E8F0',
          'blue-100': '#F1F5F9',
          'blue-50': '#F8FAFC',
          // Neutrals
          black: '#000000',
          'gray-900': '#0F172A',
          'gray-800': '#1E293B',
          'gray-700': '#334155',
          'gray-600': '#475569',
          'gray-500': '#64748B',
          'gray-400': '#94A3B8',
          'gray-300': '#CBD5E1',
          'gray-200': '#E2E8F0',
          'gray-100': '#F1F5F9',
          'gray-50': '#F8FAFC',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-down': 'fadeInDown 0.8s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(59, 130, 246, 0.5), 0 0 10px rgba(59, 130, 246, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.8), 0 0 30px rgba(59, 130, 246, 0.5)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}

