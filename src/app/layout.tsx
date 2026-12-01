import type { Metadata } from "next"
import { Toaster } from "@/components/ui/sonner"
import { company } from "@/content/site"
import "./globals.css"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theailab.co"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} | 교육에서 시작하는 AX`,
    template: `%s | ${company.name}`,
  },
  description:
    "더에이아이랩은 직무 맞춤 AI 에이전트 교육으로 시작해 업무 구축과 조직 내재화까지 함께하는 AX 파트너입니다.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: company.name,
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: 페이지 이동 때는 부드러운 스크롤을 끄고 바로 맨 위로 이동 (Next.js 16)
    <html lang="ko" className="h-full antialiased" data-scroll-behavior="smooth">
      <head>
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
