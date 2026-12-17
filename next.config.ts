import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // 부트캠프를 사업(첨단산업·청년도약) → 유형 구조로 바꾸기 전 주소
  // 로컬에서 서브도메인(camp.localhost 등)으로 열 때 개발 서버 리소스를 허용합니다.
  allowedDevOrigins: ["*.localhost"],
  async redirects() {
    return [
      { source: "/bootcamp/advanced", destination: "/bootcamp/hightech/advanced", permanent: true },
      { source: "/bootcamp/practical", destination: "/bootcamp/hightech/practical", permanent: true },
      // 사업 첫 화면은 없애고 첫 유형 제안서로 바로 보냅니다. (나중에 되살릴 수 있게 임시 이동)
      { source: "/bootcamp/hightech", destination: "/bootcamp/hightech/advanced", permanent: false },
      { source: "/bootcamp/youth", destination: "/bootcamp/youth/advanced", permanent: false },
      // 참여 신청서는 참여기업 아래로 옮겼습니다.
      { source: "/bootcamp/partner", destination: "/bootcamp/companies/apply", permanent: true },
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
