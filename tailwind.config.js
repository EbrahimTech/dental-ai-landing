/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0F766E', // Teal-700 - Professional dental green
          primaryHover: '#0D5D56', // Teal-800
          accent: '#0891B2', // Cyan-600 - Trust and technology
          secondary: '#F0FDFA', // Teal-50 - Light background
          tertiary: '#134E4A' // Teal-900 - Dark text
        },
        dental: {
          white: '#FEFEFE', // Pure white for teeth
          blue: '#0EA5E9', // Sky-500 - Trust and cleanliness
          green: '#10B981', // Emerald-500 - Health and growth
          gold: '#F59E0B', // Amber-500 - Premium and quality
          silver: '#6B7280' // Gray-500 - Professional
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F8FAFC', // Slate-50
          medium: '#F1F5F9', // Slate-100
          hard: '#E2E8F0' // Slate-200
        },
        text: {
          base: '#0F172A', // Slate-900
          secondary: '#334155', // Slate-700
          mute: '#64748B', // Slate-500
          light: '#94A3B8' // Slate-400
        },
        border: {
          soft: '#E2E8F0', // Slate-200
          medium: '#CBD5E1', // Slate-300
          hard: '#94A3B8' // Slate-400
        },
        success: '#10B981', // Emerald-500
        warning: '#F59E0B', // Amber-500
        error: '#EF4444', // Red-500
        info: '#3B82F6' // Blue-500
      },
      boxShadow: {
        card: '0 6px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.08)'
      },
      borderRadius: {
        xl: '14px',
        '2xl': '18px',
        '3xl': '28px'
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' }
        }
      }
    }
  },
  plugins: []
};
