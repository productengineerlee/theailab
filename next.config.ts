import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // 부트캠프를 사업(첨단산업·청년도약) → 유형 구조로 바꾸기 전 주소
  async redirects() {
    return [
      { source: "/bootcamp/advanced", destination: "/bootcamp/hightech/advanced", permanent: true },
      { source: "/bootcamp/practical", destination: "/bootcamp/hightech/practical", permanent: true },
    ]
  },
  experimental: {
    serverActions: {
      // 파일은 브라우저에서 저장소로 바로 올리고 서버에는 주소만 보냅니다(Vercel 요청 제한 약 4.5MB)
      bodySizeLimit: "4mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
