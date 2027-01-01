import type { NextConfig } from "next";

// 測試環境變數是否被載入
const nextConfig: NextConfig = {
  reactCompiler: true,
  // 《解咒》改寫中，試閱頁先轉回系列頁（2027-01-01）；要恢復就刪掉這段
  async redirects() {
    return ['/that-feeling-3-vol6.html', '/that-feeling-3-vol6-trial.html'].map((source) => ({
      source, destination: '/that-feeling-3.html', permanent: false,
    }));
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
