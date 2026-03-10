// Unified Premium Design System for Guider
// Minimal, Silicon Valley-style with dark/light themes
// Colors: Maximum 2-3 colors per theme
// Focus: Clean, minimal, professional

export const themes = {
  light: {
    colors: {
      background: '#FFFFFF',
      surface: '#FAFAFA',
      border: '#E5E5E5',
      primary: '#000000',
      secondary: '#737373',
      tertiary: '#D4D4D4',
      accent: '#0066FF',
      success: '#16A34A',
      error: '#DC2626',
      warning: '#EA580C',
    },
    typography: {
      heading: {
        fontSize: '32px',
        fontWeight: 600,
        lineHeight: 1.2,
      },
      subheading: {
        fontSize: '24px',
        fontWeight: 600,
        lineHeight: 1.3,
      },
      body: {
        fontSize: '16px',
        fontWeight: 400,
        lineHeight: 1.6,
      },
      small: {
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: 1.5,
      },
    },
  },
  dark: {
    colors: {
      background: '#0F0F0F',
      surface: '#1A1A1A',
      border: '#2A2A2A',
      primary: '#FFFFFF',
      secondary: '#A3A3A3',
      tertiary: '#515151',
      accent: '#3B82F6',
      success: '#22C55E',
      error: '#EF4444',
      warning: '#F97316',
    },
    typography: {
      heading: {
        fontSize: '32px',
        fontWeight: 600,
        lineHeight: 1.2,
      },
      subheading: {
        fontSize: '24px',
        fontWeight: 600,
        lineHeight: 1.3,
      },
      body: {
        fontSize: '16px',
        fontWeight: 400,
        lineHeight: 1.6,
      },
      small: {
        fontSize: '14px',
        fontWeight: 400,
        lineHeight: 1.5,
      },
    },
  },
};

export const theme = themes.light;

export const globalTokens = {
  font: {
    heading: '"Inter", "Geist", "Satoshi", sans-serif',
    body: '"Inter", sans-serif',
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  shadow: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0 2px 8px rgba(0, 0, 0, 0.08)',
    lg: '0 4px 16px rgba(0, 0, 0, 0.1)',
  },
  transition: {
    fast: '150ms ease-out',
    normal: '250ms ease-out',
    slow: '400ms ease-out',
  },
};

// Button Variants
export function Button({ variant = 'primary', children, ...props }) {
  const base =
    'px-5 py-2 rounded-[10px] font-medium transition-all duration-150 focus:outline-none';
  const variants = {
    primary: `${base} bg-[#4F46E5] text-white hover:bg-[#6366F1]`,
    secondary: `${base} bg-[#F9FAFB] text-[#111827] border border-[#E5E7EB] hover:bg-[#E5E7EB]`,
    outline: `${base} bg-transparent text-[#4F46E5] border border-[#4F46E5] hover:bg-[#F9FAFB]`,
  };
  return (
    <button className={variants[variant]} {...props}>{children}</button>
  );
}

// Card
export function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-[12px] border border-[#E5E7EB] shadow-sm ${className}`}>
      {children}
    </div>
  );
}

// Input
export function Input({ ...props }) {
  return (
    <input
      className="w-full px-4 py-2 rounded-[8px] border border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] focus:ring-2 focus:ring-[#4F46E5] focus:outline-none transition-all"
      {...props}
    />
  );
}

// Badge
export function Badge({ type = 'default', children }) {
  const base = 'px-3 py-1 rounded-full text-xs font-medium';
  const variants = {
    default: `${base} bg-[#F9FAFB] text-[#4F46E5] border border-[#E5E7EB]`,
    remote: `${base} bg-[#E0E7FF] text-[#4F46E5]`,
    fulltime: `${base} bg-[#D1FAE5] text-[#10B981]`,
    new: `${base} bg-[#FDE68A] text-[#F59E42]`,
  };
  return <span className={variants[type]}>{children}</span>;
}

// Typography
export function Heading({ level = 1, children, className = '' }) {
  const Tag = `h${level}`;
  const sizes = {
    1: 'text-4xl font-bold',
    2: 'text-2xl font-bold',
    3: 'text-xl font-semibold',
    4: 'text-lg font-medium',
  };
  return (
    <Tag className={`${sizes[level]} text-[#111827] font-heading ${className}`}>{children}</Tag>
  );
}

export function Text({ size = 'base', weight = 'regular', className = '', children }) {
  const sizes = {
    base: 'text-base',
    sm: 'text-sm',
    lg: 'text-lg',
  };
  const weights = {
    regular: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold',
  };
  return (
    <span className={`${sizes[size]} ${weights[weight]} text-[#111827] font-body ${className}`}>{children}</span>
  );
}
