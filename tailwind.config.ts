import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#538349',
          light: '#6b9c5e',
          dark: '#3d6235',
        },
        secondary: '#2c2c2c',
        accent: '#f0f7ed',
        text: {
          DEFAULT: '#1a1a1a',
          light: '#666666',
        },
        background: {
          DEFAULT: '#ffffff',
          alt: '#f8faf7',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'base': '16px',
        'sm': '14px',
        'lg': '18px',
        'h3': '24px',
        'h2': '32px',
        'h1': '48px',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
    },
  },
  plugins: [],
};

export default config;
