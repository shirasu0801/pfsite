/** @type {import('next').NextConfig} */
const nextConfig = {
  // srcディレクトリを使用するための設定
  experimental: {
    appDir: true,
  },
  // 画像ホスティングを設定する場合はここに記述
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
};

module.exports = nextConfig;