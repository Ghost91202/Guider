module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // MongoDB Green Accent (Primary)
        'mongo': '#00ED64',
        'mongo-dark': '#00C853',
        'mongo-darker': '#00A651',

        // Dark Theme (Primary)
        'dark-bg': '#001E2B',
        'dark-bg-secondary': '#0F172A',
        'dark-bg-tertiary': '#111827',
        'dark-surface': '#1A202C',

        // Light Theme
        'light-bg': '#FFFFFF',
        'light-bg-secondary': '#F9FAFB',
        'light-surface': '#F3F4F6',

        // Text Colors
        'text-primary': '#E5E7EB',
        'text-secondary': '#9CA3AF',
        'text-tertiary': '#6B7280',
        'text-inverse': '#001E2B',

        // Semantic Colors
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444',
        'info': '#3B82F6',

        // Borders
        'border-light': '#374151',
        'border-medium': '#1F2937',
        'border-dark': '#111827',

        // Legacy colors (kept for compatibility)
        primary: '#000000',
        secondary: '#6B7280',
        tertiary: '#D1D5DB',
        background: '#FFFFFF',
        surface: '#F9FAFB',
        'surface-hover': '#F3F4F6',
        border: '#E5E7EB',
        'card-bg': '#FFFFFF',
        accent: '#0066FF',
        'accent-light': '#E0F0FF',
      },
      fontFamily: {
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'mono': ['Courier New', 'monospace'],
        heading: ['Inter', 'Geist', 'Satoshi', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        // Display & Headings
        'display-xl': ['48px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.02em' }],
        'heading-l': ['36px', { lineHeight: '1.25', fontWeight: '700', letterSpacing: '-0.01em' }],
        'heading-m': ['24px', { lineHeight: '1.33', fontWeight: '600' }],
        'heading-s': ['20px', { lineHeight: '1.4', fontWeight: '600' }],
        // Body
        'body': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.57', fontWeight: '400' }],
        'body-xs': ['12px', { lineHeight: '1.67', fontWeight: '400' }],
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'input': '6px',
        'badge': '6px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '48px',
        '4xl': '64px',
        '5xl': '80px',
        '6xl': '96px',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'sm': '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        'base': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'md': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'lg': '0 12px 16px rgba(0, 0, 0, 0.15)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'accent': '0 0 0 3px rgba(0, 237, 100, 0.1)',
        'card-light': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 12px rgba(0, 0, 0, 0.12)',
        'header': '0 1px 2px rgba(0, 0, 0, 0.04)',
        'none': 'none',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '200ms',
        'slow': '300ms',
        200: '200ms',
        300: '300ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin': 'spin 1.2s linear infinite',
        'bounce': 'bounce 1s infinite',
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideIn: {
          'from': { transform: 'translateY(-10px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
