import type { Config } from 'tailwindcss';

const config: Config = {
  // ダークモードを 'class' に設定
  darkMode: 'class', 
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // カスタムフォントやカラーなどをここに追加
    },
  },
  plugins: [],
};

export default config;