/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'display': ['Cal Sans', 'Inter', 'system-ui', 'sans-serif'],
        'arabic': ['Cairo', 'Tajawal', 'Noto Sans Arabic', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#0F766E', // Teal-700 - Professional dental green
          primaryHover: '#0D5D56', // Teal-800
          primaryLight: '#14B8A6', // Teal-500
          accent: '#0891B2', // Cyan-600 - Trust and technology
          accentHover: '#0E7490', // Cyan-700
          secondary: '#F0FDFA', // Teal-50 - Light background
          tertiary: '#134E4A', // Teal-900 - Dark text
          gradient: {
            from: '#0F766E',
            via: '#0891B2',
            to: '#10B981'
          }
        },
        dental: {
          white: '#FEFEFE', // Pure white for teeth
          blue: '#0EA5E9', // Sky-500 - Trust and cleanliness
          green: '#10B981', // Emerald-500 - Health and growth
          gold: '#F59E0B', // Amber-500 - Premium and quality
          silver: '#6B7280', // Gray-500 - Professional
          platinum: '#E5E7EB' // Gray-200 - Premium feel
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F8FAFC', // Slate-50
          medium: '#F1F5F9', // Slate-100
          hard: '#E2E8F0', // Slate-200
          glass: 'rgba(255, 255, 255, 0.8)',
          glassDark: 'rgba(0, 0, 0, 0.8)'
        },
        text: {
          base: '#0F172A', // Slate-900
          secondary: '#334155', // Slate-700
          mute: '#64748B', // Slate-500
          light: '#94A3B8', // Slate-400
          inverse: '#FFFFFF'
        },
        border: {
          soft: '#E2E8F0', // Slate-200
          medium: '#CBD5E1', // Slate-300
          hard: '#94A3B8', // Slate-400
          gradient: 'linear-gradient(135deg, #0F766E, #0891B2, #10B981)'
        },
        success: '#10B981', // Emerald-500
        warning: '#F59E0B', // Amber-500
        error: '#EF4444', // Red-500
        info: '#3B82F6', // Blue-500
        gradient: {
          primary: 'linear-gradient(135deg, #0F766E 0%, #0891B2 50%, #10B981 100%)',
          secondary: 'linear-gradient(135deg, #F0FDFA 0%, #E0F2FE 100%)',
          accent: 'linear-gradient(135deg, #0EA5E9 0%, #10B981 100%)',
          premium: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
          glass: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
        }
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 6px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.08)',
        'card-strong': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'glow': '0 0 20px rgba(15, 118, 110, 0.3)',
        'glow-accent': '0 0 20px rgba(8, 145, 178, 0.3)',
        'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'neon': '0 0 5px #0F766E, 0 0 10px #0F766E, 0 0 15px #0F766E, 0 0 20px #0F766E'
      },
      borderRadius: {
        'xl': '14px',
        '2xl': '18px',
        '3xl': '28px',
        '4xl': '32px',
        '5xl': '40px'
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        '3xl': '40px'
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'fade-in-left': 'fadeInLeft 0.6s ease-out',
        'fade-in-right': 'fadeInRight 0.6s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'gradient': 'gradient 15s ease infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out'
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
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #0F766E, 0 0 10px #0F766E, 0 0 15px #0F766E' },
          '100%': { boxShadow: '0 0 10px #0F766E, 0 0 20px #0F766E, 0 0 30px #0F766E' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' }
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-mesh': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'dental-pattern': 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%230F766E" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        'grid-pattern': 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%230F766E" fill-opacity="0.03"%3E%3Cpath d="M0 0h40v40H0z"/%3E%3C/g%3E%3C/svg%3E")'
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100'
      }
    }
  },
  plugins: []
};
