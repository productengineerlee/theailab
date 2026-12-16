import Image from "next/image"
import Link from "next/link"
import { company, footerLinks, nav } from "@/content/site"
import { mainHref } from "@/lib/subsites"

interface FooterProps {
  /** 서브도메인 구역에서 쓸 때: 본 사이트 링크에 본 사이트 주소를 붙입니다. */
  external?: boolean
}

/** 하단 정보: 윗줄은 로고와 메뉴 한 줄, 아랫줄은 회사 정보와 연락처 */
export function Footer({ external = false }: FooterProps) {
  const href = (path: string) => (external ? mainHref(path) : path)
  return (
    <footer className="border-t bg-white text-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
          <Image
            src="/images/theailab-logo.png"
            alt={company.nameEn}
            width={481}
            height={81}
            className="h-5 w-auto self-start md:self-auto"
          />
          <p className="text-muted-foreground">교육에서 시작해 일하는 방식까지 바꾸는 AX 파트너</p>
        </div>

        <nav aria-label="하단 메뉴" className="flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground">
          {[...nav, ...footerLinks].map((item) => (
            <Link key={item.href} href={href(item.href)} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
          <a href={company.codingxUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            코딩엑스
          </a>
        </nav>
      </div>

      <div className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-6 leading-relaxed text-muted-foreground md:flex-row md:items-end md:justify-between md:px-8">
          <div className="space-y-1">
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>대표이사: {company.ceo}</span>
              <span>사업자등록번호: {company.businessNumber}</span>
              <span>통신판매업: {company.mailOrderNumber}</span>
            </p>
            <p>주소 : {company.address}</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>전화: {company.tel}</span>
              <span>
                이메일:{" "}
                <a href={`mailto:${company.email}`} className="hover:text-foreground">
                  {company.email}
                </a>
              </span>
            </p>
            <p className="pt-2">© {company.nameEn}. All rights reserved.</p>
          </div>
          <Link href={href("/privacy")} className="font-semibold text-foreground/80 hover:text-foreground">
            개인정보처리방침
          </Link>
        </div>
      </div>
    </footer>
  )
}
