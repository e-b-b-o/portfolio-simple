import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/features/**/*.{ts,tsx}',
    './src/data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-general-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#ffffff',
          subtle: '#fafafa',
          muted: '#f4f4f5',
          dark: '#000000',
        },
        ink: {
          DEFAULT: '#18181b',
          secondary: '#3f3f46',
          muted: '#52525b',
          subtle: '#71717a',
          faint: '#a1a1aa',
        },
        accent: {
          blue: '#2563eb',
          'blue-dark': '#1d4ed8',
          ice: '#96c7ff',
          rose: '#ff9ec2',
        },
      },
      boxShadow: {
        'sticky-card':
          '0 -0.6px 3px -0.83px rgba(244, 244, 245, 0.5), 0 -2.29px 11.44px -1.67px rgba(244, 244, 245, 0.5), 0 -10px 50px -2.5px rgba(244, 244, 245, 0.5), 0 1px 2px rgba(24, 24, 27, 0.04)',
        'nav-pill': '0 4px 24px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
