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
`draft: true` 또는 `[확정 필요]` 주석이 붙은 항목이 아직 확정 전인 문구입니다. 사이트 화면에는 따로 표시하지 않습니다.

| 확정할 내용 | 위치 |
|---|---|
| 메인 카피 | `hero` |
| 미션·비전 | `about` |
| AX 서비스 상품 구성 | `products` |
| 워크플로우 단계·기간 | `workflow` |
| FAQ (비용 공개 범위) | `faqs` |
| 상담 띠 문구·상담 혜택 | `consultBand` |
| 전문가(강사진) | 관리자 > 전문가 (연결 전에는 `src/content/seed.ts`의 예시) |
| codingx.ai 연계 문구 | `codingx` |
| 연혁 | `history` |
| 실적 숫자 | 관리자 > 실적 숫자 (연결 전에는 `src/content/seed.ts`) |
| 개인정보처리방침 | `src/app/(site)/privacy/page.tsx` |

예시 데이터의 **예시** 배지는 `NEXT_PUBLIC_SHOW_DRAFT_MARKS=false` 로 숨길 수 있습니다.

## Supabase 연결

1. Supabase에서 프로젝트를 만들고, **SQL Editor**에서 [`supabase/schema.sql`](supabase/schema.sql)을 실행합니다.
   테이블(`cases`, `experts`, `showcases`, `press`, `jobs`, `site_stats`, `inquiries`, `admins`), 접근 규칙(RLS), 이미지 저장소(`media`)가 만들어집니다.
2. 이어서 [`supabase/seed.sql`](supabase/seed.sql)을 실행해 초기 데이터를 넣습니다.
   전문가·언론 보도·실적 숫자는 공개 상태로, 예시 레퍼런스·결과물·채용 공고는 **비공개**로 들어갑니다.
   (Supabase를 연결하면 사이트는 `seed.ts` 대신 DB를 읽으므로, 이 단계를 건너뛰면 해당 페이지가 비어 보입니다.)
3. `.env.example`을 `.env.local`로 복사하고 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`를 넣습니다.
4. **Authentication > Users > Add user**로 관리자 계정을 만들고, SQL Editor에서 관리자로 등록합니다.

   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = '관리자이메일@example.com';
   ```
5. `npm run dev` 후 `/admin/login`에서 로그인합니다.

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

Vercel 프로젝트 `theailab`이 이 저장소의 `main`에 연결되어 있어, `main`에 올리면 자동으로 배포됩니다.
서버 지역은 `vercel.json`에서 서울(`icn1`)로 정합니다. DB(Supabase)와 가까워야 관리자 화면이 빨리 열립니다. DB 지역을 옮기면 함께 바꿉니다.
환경변수는 Vercel **Settings > Environment Variables**에 등록합니다(`.env.example` 참고, `RESEND_API_KEY`는 Secret).

- 관리자 화면의 이미지·파일은 브라우저에서 Supabase 저장소로 바로 올리고, 서버에는 주소만 보냅니다.
  Vercel은 서버로 보내는 요청을 약 4.5MB로 제한하기 때문입니다. (이미지 4MB, 결과물 파일 10MB까지)
- 오픈할 때 `NEXT_PUBLIC_SHOW_DRAFT_MARKS=false`로 "예시" 배지를 숨깁니다.
기존 theailab.co 주소를 옮길 때는 예전 URL(`/en/page/21`, `/bbs/...` 등)을 새 페이지로 보내는 리다이렉트를 `next.config.ts`의 `redirects`에 추가하세요.

### 서브도메인 (camp.theailab.co 등)

한 프로젝트 안의 구역을 서브도메인으로 따로 엽니다. 설정은 `src/lib/subsites.ts` 한 곳에 있고, 요청 처리는 `src/proxy.ts`가 합니다.

| 서브도메인 | 앱 안의 경로 | 환경변수 |
|---|---|---|
| camp.theailab.co | `/bootcamp` | `NEXT_PUBLIC_CAMP_ORIGIN` |
| high.theailab.co (예정) | `/high` | `NEXT_PUBLIC_HIGH_ORIGIN` |

켜는 순서:
1. Vercel **Settings > Domains**에 서브도메인을 추가합니다.
2. 가비아 DNS에 Vercel이 알려 주는 CNAME 레코드를 추가합니다. (본 도메인 레코드는 그대로 둡니다)
3. Vercel에서 도메인이 확인(Valid)되면 환경변수에 서브도메인 주소와 `NEXT_PUBLIC_SITE_URL`(본 사이트 실제 주소)을 넣고 다시 배포합니다.

켜진 뒤에는 `camp.theailab.co/consult`처럼 짧은 주소로 보이고, 본 사이트의 `/bootcamp/...` 주소는 서브도메인으로 이동합니다.
구역 밖 경로(개인정보처리방침 등)는 본 사이트로 보냅니다. 부트캠프에 새 첫 단계 경로(예: `/bootcamp/faq`)를 만들면 `subsites.ts`의 `routes`에 추가하세요.
로컬에서는 `.env.development.local`에 `NEXT_PUBLIC_CAMP_ORIGIN=http://camp.localhost:3000`을 넣고 `http://camp.localhost:3000`으로 확인합니다.
