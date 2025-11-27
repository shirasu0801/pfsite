import Portfolio from '@/components/Portfolio'; // 別途定義したコンポーネントをインポート

/**
 * Next.jsのトップページコンポーネント (サーバーコンポーネント)
 * ここでは主にデータのフェッチや静的な構造の定義を行います。
 * クライアント側のインタラクションが必要な部分は子コンポーネントに委譲します。
 */
export default function Home() {
  return (
    // Portfolioコンポーネント全体をページに埋め込む
    <Portfolio />
  );
}