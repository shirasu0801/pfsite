import type { Metadata } from 'next';
import './global.css'; // グローバルCSS (Tailwind) をインポート

/**
 * サイトのメタデータ定義 (SEOに重要)
 */
export const metadata: Metadata = {
  title: 'Kenta Ito | フルスタック開発者ポートフォリオ',
  description: 'TypeScript, React, Next.js, Node.jsを用いたWebアプリケーション開発ポートフォリオ。',
};

/**
 * ルートレイアウトコンポーネント (すべてのページに適用)
 * @param {React.ReactNode} children - page.tsxや他のルートがここに入ります
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body>
        {/* children に page.tsx の内容が入る */}
        {children}
      </body>
    </html>
  );
}