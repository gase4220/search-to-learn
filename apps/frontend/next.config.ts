import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      // その他許可したいドメインがあればここに追加
    ],
    unoptimized: true,
  },
  // output: "export", // 動的ルートのため無効化
};

export default nextConfig;
