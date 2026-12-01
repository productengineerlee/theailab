import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "관리자",
  robots: { index: false, follow: false },
}

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen flex-col bg-muted/40">{children}</div>
}
