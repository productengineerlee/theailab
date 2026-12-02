import Image from "next/image"
import Link from "next/link"
import { company, nav } from "@/content/site"

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Image
            src="/images/theailab-logo.png"
            alt={company.nameEn}
            width={481}
            height={81}
            className="h-6 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            교육에서 시작해 일하는 방식까지 바꾸는 AX 파트너
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">바로가기</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={company.codingxUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                codingx.ai
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">문의</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/contact" className="hover:text-foreground">
                상담 요청하기
              </Link>
            </li>
            <li>전화 {company.tel}</li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-foreground">
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-6 text-sm leading-relaxed text-muted-foreground md:flex-row md:items-end md:justify-between md:px-8">
          <div className="space-y-1">
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>대표이사: {company.ceo}</span>
              <span>사업자등록번호: {company.businessNumber}</span>
              <span>통신판매업: {company.mailOrderNumber}</span>
            </p>
            <p>주소 : {company.address}</p>
            <p>© {company.nameEn}. All rights reserved.</p>
          </div>
          <Link href="/privacy" className="font-medium text-foreground/70 hover:text-foreground">
            개인정보처리방침
          </Link>
        </div>
      </div>
    </footer>
  )
}
