import type { Config } from 'tailwindcss';

export default <Config>{
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        'dark-green': '#064E3B',
        'primary-green': '#047857',
        'accent-green': '#10B981',
        'background': '#F8FAFC',
        'text-primary': '#0F172A',
        'text-secondary': '#64748B',
      },
    },
  },
  darkMode: 'class',
};
