/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#1B75E1',
          700: '#1567C9',
          900: '#0F4FA8',
        },
        sky: {
          50: '#EEF4FC',
          100: '#C1D9F8',
          400: '#3987E8',
        },
        page: '#E6ECF4',
        navy: {
          700: '#15355F',
          900: '#0B2240',
        },
        muted: '#5B6B82',
        line: '#D6DFEB',
        accentYellow: '#F2CC3D',
      },
      fontFamily: {
        arabic: ['"IBM Plex Sans Arabic"', '"Plex Arabic Fallback"', 'Tahoma', 'sans-serif'],
        latin: ['"IBM Plex Sans"', '"Plex Latin Fallback"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
      },
    },
  },
  plugins: [],
};
