<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AI Agent 개발 가이드

## 프로젝트 개요

더에이아이랩 회사 홈페이지. 콘셉트는 **"교육에서 시작하는 AX"**: 직무 맞춤 AI 에이전트 교육 → 과제 선별 → 파일럿 구축 → 확산·내재화.
주 고객은 기업·대학·공공기관이며, 사이트의 목적은 교육·AX 상담 요청을 받는 것입니다.

- **프레임워크**: Next.js 16 (App Router, `cacheComponents: true`) + React 19 + TypeScript
- **스타일**: Tailwind CSS v4, shadcn/ui (new-york, neutral), 아이콘 lucide-react
- **데이터**: Supabase (DB, Auth, Storage). 스키마는 `supabase/schema.sql`
- 자세한 구조와 설정은 `README.md` 참고

## 핵심 규칙

### 문구와 데이터
- 고정 문구는 `src/content/site.ts`에만 둡니다. 페이지 파일에 문구를 직접 흩뿌리지 않습니다.
- 확정 전 문구는 `draft: true` 또는 `[확정 필요]` 주석으로 표시하고, 화면에는 따로 표시하지 않습니다. (`DraftBadge`는 예시 데이터의 "예시" 표시에만 씁니다.)
- 실제 고객 실적을 지어내지 않습니다. 예시 데이터는 `src/content/seed.ts`에 두고 `isSample: true`로 표시합니다.
- 사이트에 보이는 문구는 모두 한국어로 씁니다.

### 데이터 읽기·쓰기
- 공개 페이지 데이터는 `src/lib/data.ts`의 `"use cache"` 함수로 읽고, `cacheTag`로 태그를 붙입니다.
- 관리자 저장은 `src/app/actions/admin.ts`의 서버 액션에서 하고, 저장 후 `updateTag(TAGS.x)`로 공개 페이지를 즉시 갱신합니다.
- 관리자 화면은 요청마다 `requireAdmin()`으로 권한을 확인하고, 해당 컴포넌트를 `<Suspense>` 안에 둡니다.
- 권한의 최종 방어선은 DB의 RLS 정책입니다. 테이블을 추가하면 반드시 RLS와 정책을 함께 작성합니다.
- 비밀번호·키를 코드에 넣지 않습니다. 환경변수는 `.env.local` (예시는 `.env.example`).

### UI 컴포넌트
- 모든 UI는 shadcn/ui 기반입니다. 추가: `npx shadcn@latest add [component]`
- `src/components/ui/`는 직접 수정하지 않습니다. 커스터마이징은 래퍼 컴포넌트로 합니다.
- 공개 페이지 컴포넌트는 `src/components/site/`, 관리자 컴포넌트는 `src/components/admin/`.
- 섹션은 `Section`/`SectionHeader`, 하위 페이지 상단은 `PageHero`, 하단 상담 유도는 `ConsultBand`를 씁니다.
- 색상은 테마 토큰을 씁니다: `primary`(로고 네이비), `brand`(강조 인디고), `brand-soft`, `ink`(어두운 섹션).

### 코딩 컨벤션
- TypeScript strict, `any` 지양. 컴포넌트 props는 interface.
- 함수형 컴포넌트, 파일명은 PascalCase(컴포넌트) / camelCase(유틸리티).
- Tailwind 유틸리티 우선, 조건부 클래스는 `cn()`. 인라인 style 지양.
- 모바일 우선 반응형, 접근성(레이블, aria) 고려.

## 명령어

```bash
npm run dev     # 개발 서버 (http://localhost:3000)
npm run build   # 프로덕션 빌드
npm run lint    # 린트
```
