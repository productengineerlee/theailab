# 더에이아이랩 홈페이지

"교육에서 시작하는 AX" 콘셉트의 회사 홈페이지와 관리자 화면입니다.

- **기술**: Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Supabase
- **공개 페이지**: 홈 `/` · AX 서비스 `/ax` · AI 교육 `/education` · 전문가 `/experts` · 레퍼런스 `/references` · 회사소개 `/about` · 상담 요청 `/contact`
- **관리자**: `/admin` (상담 관리 · 레퍼런스 · 전문가 · 결과물 예시 · 실적 숫자)

## 바로 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다. Supabase를 연결하지 않아도 공개 페이지는 **예시 데이터**로 동작합니다.
이때 상담 요청은 저장되지 않고 서버 로그에만 남습니다.

## 임시 문구 고치기

확정 전 문구는 모두 [`src/content/site.ts`](src/content/site.ts) 한 파일에 모여 있습니다.
`draft: true` 또는 `[확정 필요]` 주석이 붙은 항목이 임시 문구이고, 사이트에서는 주황색 **임시 문구** 배지로 표시됩니다.

| 확정할 내용 | 위치 |
|---|---|
| 메인 카피 | `hero` |
| 미션·비전 | `about` |
| AX 서비스 상품 구성 | `products` |
| 워크플로우 단계·기간 | `workflow` |
| FAQ (비용 공개 범위) | `faqs` |
| 파일럿 파트너 혜택 | `pilotPartner` |
| 전문가(강사진) | 관리자 > 전문가 (연결 전에는 `src/content/seed.ts`의 예시) |
| codingx.ai 연계 문구 | `codingx` |
| 회사 주소·대표자명 | `company` |
| 연혁 | `history` |
| 실적 숫자 | 관리자 > 실적 숫자 (연결 전에는 `src/content/seed.ts`) |
| 개인정보처리방침 | `src/app/(site)/privacy/page.tsx` |

오픈 전에는 `NEXT_PUBLIC_SHOW_DRAFT_MARKS=false` 로 배지를 숨기세요.

## Supabase 연결

1. Supabase에서 프로젝트를 만들고, **SQL Editor**에서 [`supabase/schema.sql`](supabase/schema.sql)을 실행합니다.
   테이블(`cases`, `experts`, `showcases`, `site_stats`, `inquiries`, `admins`), 접근 규칙(RLS), 이미지 저장소(`media`)가 만들어집니다.
2. `.env.example`을 `.env.local`로 복사하고 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`를 넣습니다.
3. **Authentication > Users > Add user**로 관리자 계정을 만들고, SQL Editor에서 관리자로 등록합니다.

   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = '관리자이메일@example.com';
   ```
4. `npm run dev` 후 `/admin/login`에서 로그인합니다.

### 보안 구조

- 관리자 권한은 `admins` 테이블에 등록된 계정만 가집니다. 비밀번호는 Supabase Auth가 관리하며 코드에 들어 있지 않습니다.
- DB 접근 규칙(RLS)이 최종 방어선입니다. 공개 키(anon key)로는 **공개된 레퍼런스 조회와 상담 접수만** 할 수 있고,
  상담 내역 조회·수정과 레퍼런스 편집은 관리자 로그인 상태에서만 가능합니다.
- 상담 폼은 숨김 필드로 단순 스팸봇을 거릅니다. 스팸이 많아지면 Cloudflare Turnstile 같은 확인 절차를 추가하세요.

### 새 상담 알림 메일 (선택)

[Resend](https://resend.com) API 키와 받을 주소를 `.env.local`에 넣으면, 상담이 접수될 때 메일이 갑니다.

```
RESEND_API_KEY=...
INQUIRY_NOTIFY_EMAIL=담당자@theailab.co
INQUIRY_FROM_EMAIL=noreply@인증한도메인
```

## 폴더 구조

```
src/
├── app/
│   ├── (site)/          공개 페이지
│   ├── admin/           관리자 (login, (panel)/...)
│   ├── actions/         서버 액션 (상담 접수, 관리자 저장)
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── site/            공개 페이지 컴포넌트
│   ├── admin/           관리자 컴포넌트
│   └── ui/              shadcn/ui (직접 수정하지 않음)
├── content/
│   ├── site.ts          고정 문구 (임시 문구 포함)
│   └── seed.ts          Supabase 연결 전 예시 데이터
├── lib/
│   ├── data.ts          공개 페이지 데이터 읽기 (캐시 + 관리자 수정 시 즉시 갱신)
│   ├── admin.ts         관리자 권한 확인
│   └── supabase/        Supabase 클라이언트
└── proxy.ts             /admin 로그인 세션 갱신
supabase/schema.sql      DB 스키마와 접근 규칙
```

## 명령어

```bash
npm run dev     # 개발 서버
npm run build   # 프로덕션 빌드
npm run start   # 빌드 결과 실행
npm run lint    # 린트
```

## 배포

Vercel에 저장소를 연결하고 위 환경변수를 등록하면 됩니다.
기존 theailab.co 주소를 옮길 때는 예전 URL(`/en/page/21`, `/bbs/...` 등)을 새 페이지로 보내는 리다이렉트를 `next.config.ts`의 `redirects`에 추가하세요.
