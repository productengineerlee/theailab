-- ============================================================
-- 더에이아이랩 홈페이지 DB 스키마
-- Supabase 대시보드 > SQL Editor 에 붙여 넣고 한 번 실행하세요.
-- 여러 번 실행해도 안전하도록 작성했습니다.
-- 한국체대 공모전 표는 이 파일을 실행한 뒤 contest-knsu-2026.sql, contest-knsu-2026-submit.sql, contest-knsu-2026-review.sql, contest-knsu-2026-result.sql, contest-knsu-2026-close.sql 순서로 따로 만듭니다.
-- ============================================================

create extension if not exists pgcrypto;

-- ───────────── 관리자 ─────────────
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "admins: 본인 행 조회" on public.admins;
create policy "admins: 본인 행 조회" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- 로그인한 사용자가 관리자인지 확인 (RLS 정책과 앱에서 사용)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- updated_at 자동 갱신
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ───────────── 레퍼런스 ─────────────
create table if not exists public.cases (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title           text not null,
  case_type       text not null check (case_type in ('education', 'education_ax', 'ax_build')),
  client_type     text not null check (client_type in ('company', 'university', 'public', 'other')),
  client_name     text not null,
  client_logo_url text,
  target_group    text,
  period_start    date,
  period_end      date,
  hours           numeric,
  participants    integer,
  satisfaction    numeric check (satisfaction is null or (satisfaction >= 0 and satisfaction <= 5)),
  outputs_count   integer,
  summary         text not null,
  challenge       text,
  approach        text,
  outputs         text[] not null default '{}', -- 예전 결과물 제목 목록 (output_items가 비어 있을 때만 사용)
  output_items    jsonb not null default '[]',  -- [{title, description, url, isFile}]
  curriculum      jsonb not null default '[]',  -- [{session, time, topic, content}]
  photo_urls      text[] not null default '{}', -- 현장 사진
  impact          text,
  testimonial     text,
  cover_image_url text,
  has_detail_page boolean not null default false,
  is_published    boolean not null default false,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- 이미 만든 테이블에도 현장 사진·과정 구성표·결과물(파일/링크) 열을 더합니다.
alter table public.cases add column if not exists output_items jsonb not null default '[]';
alter table public.cases add column if not exists curriculum jsonb not null default '[]';
alter table public.cases add column if not exists photo_urls text[] not null default '{}';

drop trigger if exists cases_updated_at on public.cases;
create trigger cases_updated_at before update on public.cases
  for each row execute function public.set_updated_at();

alter table public.cases enable row level security;

drop policy if exists "cases: 공개 항목 조회" on public.cases;
create policy "cases: 공개 항목 조회" on public.cases
  for select to anon, authenticated using (is_published or public.is_admin());

drop policy if exists "cases: 관리자 전체 권한" on public.cases;
create policy "cases: 관리자 전체 권한" on public.cases
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 교육 결과물 예시 ─────────────
create table if not exists public.showcases (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  role         text not null,
  client_type  text not null check (client_type in ('company', 'university', 'public', 'other')),
  description  text not null,
  image_url    text,
  is_published boolean not null default false,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists showcases_updated_at on public.showcases;
create trigger showcases_updated_at before update on public.showcases
  for each row execute function public.set_updated_at();

alter table public.showcases enable row level security;

drop policy if exists "showcases: 공개 항목 조회" on public.showcases;
create policy "showcases: 공개 항목 조회" on public.showcases
  for select to anon, authenticated using (is_published or public.is_admin());

drop policy if exists "showcases: 관리자 전체 권한" on public.showcases;
create policy "showcases: 관리자 전체 권한" on public.showcases
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 전문가 (강사·컨설턴트) ─────────────
create table if not exists public.experts (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique,
  name         text not null,
  title        text not null,
  areas        text[] not null default '{}' check (areas <@ array['education', 'ax']::text[]),
  tags         text[] not null default '{}',
  summary      text not null,
  photo_url    text,
  profile      text[] not null default '{}',
  career       text[] not null default '{}',
  highlights   text[] not null default '{}',
  is_published boolean not null default false,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- 이미 만든 테이블에도 상세 페이지 주소(slug) 열을 더합니다.
alter table public.experts add column if not exists slug text;
create unique index if not exists experts_slug_key on public.experts (slug);

drop trigger if exists experts_updated_at on public.experts;
create trigger experts_updated_at before update on public.experts
  for each row execute function public.set_updated_at();

alter table public.experts enable row level security;

drop policy if exists "experts: 공개 항목 조회" on public.experts;
create policy "experts: 공개 항목 조회" on public.experts
  for select to anon, authenticated using (is_published or public.is_admin());

drop policy if exists "experts: 관리자 전체 권한" on public.experts;
create policy "experts: 관리자 전체 권한" on public.experts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 언론 보도 ─────────────
create table if not exists public.press (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  outlet       text not null,
  category     text,              -- 분류. 예: AI 교육, AX
  published_at date,
  url          text not null check (url ~ '^https?://'),
  image_url    text,
  summary      text,
  is_published boolean not null default false,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.press add column if not exists category text;

drop trigger if exists press_updated_at on public.press;
create trigger press_updated_at before update on public.press
  for each row execute function public.set_updated_at();

alter table public.press enable row level security;

drop policy if exists "press: 공개 항목 조회" on public.press;
create policy "press: 공개 항목 조회" on public.press
  for select to anon, authenticated using (is_published or public.is_admin());

drop policy if exists "press: 관리자 전체 권한" on public.press;
create policy "press: 관리자 전체 권한" on public.press
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 채용 공고 ─────────────
create table if not exists public.jobs (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title           text not null,
  employment_type text not null default 'fulltime'
                  check (employment_type in ('fulltime', 'contract', 'freelance', 'intern')),
  location        text,
  summary         text not null,
  duties          text[] not null default '{}',
  requirements    text[] not null default '{}',
  preferred       text[] not null default '{}',
  deadline        date,              -- 비어 있으면 상시 채용
  is_open         boolean not null default true,
  apply_url       text check (apply_url is null or apply_url ~ '^https?://'),
  is_published    boolean not null default false,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

drop trigger if exists jobs_updated_at on public.jobs;
create trigger jobs_updated_at before update on public.jobs
  for each row execute function public.set_updated_at();

alter table public.jobs enable row level security;

drop policy if exists "jobs: 공개 항목 조회" on public.jobs;
create policy "jobs: 공개 항목 조회" on public.jobs
  for select to anon, authenticated using (is_published or public.is_admin());

drop policy if exists "jobs: 관리자 전체 권한" on public.jobs;
create policy "jobs: 관리자 전체 권한" on public.jobs
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 실적 숫자 ─────────────
create table if not exists public.site_stats (
  key        text primary key,
  label      text not null,
  value      text not null,
  suffix     text not null default '',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

drop trigger if exists site_stats_updated_at on public.site_stats;
create trigger site_stats_updated_at before update on public.site_stats
  for each row execute function public.set_updated_at();

alter table public.site_stats enable row level security;

drop policy if exists "site_stats: 누구나 조회" on public.site_stats;
create policy "site_stats: 누구나 조회" on public.site_stats
  for select to anon, authenticated using (true);

drop policy if exists "site_stats: 관리자 전체 권한" on public.site_stats;
create policy "site_stats: 관리자 전체 권한" on public.site_stats
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 상담 요청 ─────────────
create table if not exists public.inquiries (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  inquiry_type     text not null check (inquiry_type in ('education', 'ax', 'both', 'bootcamp', 'challenge')),
  client_type      text not null check (client_type in ('company', 'university', 'public', 'other')),
  organization     text not null check (char_length(organization) between 1 and 100),
  name             text not null check (char_length(name) between 1 and 50),
  phone            text not null check (char_length(phone) between 8 and 30),
  email            text not null check (char_length(email) between 3 and 120),
  department       text check (char_length(department) <= 100),
  headcount        text check (char_length(headcount) <= 50),
  preferred_timing text check (char_length(preferred_timing) <= 100),
  message          text check (char_length(message) <= 3000),
  source_page      text check (char_length(source_page) <= 100),
  -- 부트캠프 상담(inquiry_type = 'bootcamp')에서만 씀
  -- 관심 사업·유형 쌍. 예: 'hightech:advanced', 사업만 정하면 'youth:any', 미정이면 'undecided'
  bootcamp_picks   text[] not null default '{}' check (bootcamp_picks <@ array['hightech:advanced', 'hightech:practical', 'hightech:problem', 'hightech:any', 'youth:advanced', 'youth:practical', 'youth:any', 'undecided']::text[]),
  -- AI 챌린지 상담(inquiry_type = 'challenge')에서만 씀. 관심 대회 형태
  challenge_formats text[] not null default '{}' check (challenge_formats <@ array['contest', 'hackathon', 'capstone', 'undecided']::text[]),
  status           text not null default 'new' check (status in ('new', 'contacting', 'done', 'on_hold')),
  admin_memo       text,
  updated_at       timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

-- 기존 DB에 부트캠프 상담을 더할 때 (위 create table은 이미 있으면 건너뛰므로 아래로 맞춥니다)
alter table public.inquiries drop constraint if exists inquiries_inquiry_type_check;
alter table public.inquiries add constraint inquiries_inquiry_type_check
  check (inquiry_type in ('education', 'ax', 'both', 'bootcamp', 'challenge'));
-- AI 챌린지 상담 (aichal 구역의 /challenge/consult)
alter table public.inquiries add column if not exists challenge_formats text[] not null default '{}'
  check (challenge_formats <@ array['contest', 'hackathon', 'capstone', 'undecided']::text[]);
alter table public.inquiries add column if not exists bootcamp_picks text[] not null default '{}'
  check (bootcamp_picks <@ array['hightech:advanced', 'hightech:practical', 'hightech:problem', 'hightech:any', 'youth:advanced', 'youth:practical', 'youth:any', 'undecided']::text[]);
-- 사업과 유형을 따로 받던 이전 칸은 쌍으로 바꾸며 없앰
alter table public.inquiries drop column if exists bootcamp_business;
alter table public.inquiries drop column if exists bootcamp_businesses;
alter table public.inquiries drop column if exists bootcamp_types;

drop trigger if exists inquiries_updated_at on public.inquiries;
create trigger inquiries_updated_at before update on public.inquiries
  for each row execute function public.set_updated_at();

alter table public.inquiries enable row level security;

-- 누구나 '접수'만 가능. 조회·수정·삭제는 관리자만.
drop policy if exists "inquiries: 누구나 접수" on public.inquiries;
create policy "inquiries: 누구나 접수" on public.inquiries
  for insert to anon, authenticated
  with check (status = 'new' and admin_memo is null);

drop policy if exists "inquiries: 관리자 조회" on public.inquiries;
create policy "inquiries: 관리자 조회" on public.inquiries
  for select to authenticated using (public.is_admin());

drop policy if exists "inquiries: 관리자 수정" on public.inquiries;
create policy "inquiries: 관리자 수정" on public.inquiries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "inquiries: 관리자 삭제" on public.inquiries;
create policy "inquiries: 관리자 삭제" on public.inquiries
  for delete to authenticated using (public.is_admin());

-- ───────────── 부트캠프 기업·기관 참여 신청 ─────────────
-- 인턴 수용(기업 풀)과 문제해결형 과제 제시를 한 양식으로 받습니다.
-- intern·problems는 공고에 따라 질문이 바뀔 수 있어 jsonb로 둡니다.
create table if not exists public.partner_applications (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  org_name          text not null check (char_length(org_name) between 1 and 100),
  org_type          text not null check (org_type in ('large', 'mid', 'small', 'public', 'research', 'other')),
  industry          text check (char_length(industry) <= 100),
  employees         text check (char_length(employees) <= 30),
  region            text not null check (char_length(region) between 1 and 30),
  org_url           text check (char_length(org_url) <= 300),
  interest_fields   text[] not null default '{}' check (cardinality(interest_fields) <= 20),
  contact_name      text not null check (char_length(contact_name) between 1 and 50),
  contact_dept      text check (char_length(contact_dept) <= 100),
  contact_phone     text not null check (char_length(contact_phone) between 8 and 30),
  contact_email     text not null check (char_length(contact_email) between 3 and 120),
  participation     text[] not null check (cardinality(participation) between 1 and 4
                      and participation <@ array['intern', 'problem', 'mentor', 'hiring']),
  intern            jsonb check (intern is null or octet_length(intern::text) <= 5000),
  problems          jsonb not null default '[]' check (jsonb_typeof(problems) = 'array' and octet_length(problems::text) <= 30000),
  message           text check (char_length(message) <= 3000),
  disclose_name     boolean not null default false,
  status            text not null default 'new' check (status in ('new', 'reviewing', 'agreed', 'on_hold')),
  admin_memo        text,
  updated_at        timestamptz not null default now()
);

create index if not exists partner_applications_created_at_idx on public.partner_applications (created_at desc);

drop trigger if exists partner_applications_updated_at on public.partner_applications;
create trigger partner_applications_updated_at before update on public.partner_applications
  for each row execute function public.set_updated_at();

alter table public.partner_applications enable row level security;

-- 누구나 '신청'만 가능. 조회·수정·삭제는 관리자만.
drop policy if exists "partner_applications: 누구나 신청" on public.partner_applications;
create policy "partner_applications: 누구나 신청" on public.partner_applications
  for insert to anon, authenticated
  with check (status = 'new' and admin_memo is null);

drop policy if exists "partner_applications: 관리자 조회" on public.partner_applications;
create policy "partner_applications: 관리자 조회" on public.partner_applications
  for select to authenticated using (public.is_admin());

drop policy if exists "partner_applications: 관리자 수정" on public.partner_applications;
create policy "partner_applications: 관리자 수정" on public.partner_applications
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "partner_applications: 관리자 삭제" on public.partner_applications;
create policy "partner_applications: 관리자 삭제" on public.partner_applications
  for delete to authenticated using (public.is_admin());

-- ───────────── 부트캠프 참여기업 목록 (camp /companies) ─────────────
-- 신청서(partner_applications)와 별개로, 사이트에 보여 줄 기업 목록입니다.
create table if not exists public.bootcamp_companies (
  id           uuid primary key default gen_random_uuid(),
  name         text not null check (char_length(name) between 1 and 100),
  org_type     text not null default 'other' check (org_type in ('large', 'mid', 'small', 'public', 'research', 'other')),
  industry     text,
  region       text,
  description  text not null default '',
  ways         text[] not null default '{}' check (ways <@ array['intern', 'problem', 'mentor', 'hiring']),
  roles        text[] not null default '{}',
  logo_url     text,
  url          text,
  is_sample    boolean not null default false, -- 예시(가상) 기업
  is_published boolean not null default false,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists bootcamp_companies_updated_at on public.bootcamp_companies;
create trigger bootcamp_companies_updated_at before update on public.bootcamp_companies
  for each row execute function public.set_updated_at();

alter table public.bootcamp_companies enable row level security;

drop policy if exists "bootcamp_companies: 공개 항목 조회" on public.bootcamp_companies;
create policy "bootcamp_companies: 공개 항목 조회" on public.bootcamp_companies
  for select to anon, authenticated using (is_published or public.is_admin());

drop policy if exists "bootcamp_companies: 관리자 전체 권한" on public.bootcamp_companies;
create policy "bootcamp_companies: 관리자 전체 권한" on public.bootcamp_companies
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 예시(가상) 기업. 표가 비어 있을 때만 넣습니다. 실제 기업이 생기면 관리자 화면에서 지우거나 비공개로 돌리세요.
insert into public.bootcamp_companies (name, org_type, industry, region, description, ways, roles, is_sample, is_published, sort_order)
select * from (values
  ('누리온데이터', 'small', 'IT·소프트웨어', '서울', '데이터 분석·시각화 서비스를 만드는 기업입니다. 수료생과 함께 고객사 데이터 대시보드를 만듭니다.', array['intern', 'problem'], array['데이터 분석', 'BI 대시보드'], true, true, 10),
  ('한결스마트팩토리', 'mid', '제조', '경기', '제조 공정 데이터로 품질을 예측합니다. 불량 예측 과제를 문제해결형 과제로 제시합니다.', array['intern', 'problem', 'mentor'], array['품질 데이터 분석', '설비 예지보전'], true, true, 20),
  ('마루바이오헬스', 'small', '바이오', '대전', '임상·연구 데이터 정리를 자동화합니다. 캡스톤 멘토로 참여합니다.', array['problem', 'mentor'], array['바이오 데이터', '문서 자동화'], true, true, 30),
  ('다솜핀테크랩', 'small', '금융', '서울', '고객 상담 챗봇과 리스크 분석 서비스를 운영합니다. 우수 수료생 채용을 검토합니다.', array['intern', 'hiring'], array['금융 데이터 분석', 'LLM 서비스 기획'], true, true, 40),
  ('시온커머스', 'mid', '유통·커머스', '부산', '온라인 리뷰 분석과 마케팅 자동화를 합니다. 마케팅 직무 인턴을 받습니다.', array['intern', 'problem'], array['마케팅 데이터', '콘텐츠 생성'], true, true, 50),
  ('하람모빌리티', 'small', '미래차', '울산', '차량 센서 데이터로 이상을 탐지합니다. 센서 데이터 과제와 멘토링을 제공합니다.', array['problem', 'mentor'], array['센서 데이터', '이상 탐지'], true, true, 60),
  ('소담에듀테크', 'small', 'IT·소프트웨어', '광주', '학습 데이터를 활용한 AI 튜터를 만듭니다. 교육 서비스 운영 직무를 채용합니다.', array['intern', 'hiring'], array['교육 콘텐츠', 'AI 서비스 운영'], true, true, 70),
  ('가온복지재단', 'other', '공공·행정', '대구', '복지 상담 기록 요약과 행정 문서 자동화를 시도합니다. 사회복지 분야 과제를 제시합니다.', array['problem', 'mentor'], array['사회복지 행정', '문서 요약'], true, true, 80)
) as v(name, org_type, industry, region, description, ways, roles, is_sample, is_published, sort_order)
where not exists (select 1 from public.bootcamp_companies);

-- ───────────── 참여대학 운영 사례 (camp /universities) ─────────────
-- 대학별·회차별로 한 건씩. 사진·결과물은 media 저장소(공개)에 올립니다.
create table if not exists public.bootcamp_cohorts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9-]+$'),
  university    text not null check (char_length(university) between 1 and 100),
  term          text not null check (char_length(term) between 1 and 100),
  picks         text[] not null default '{}' check (picks <@ array['hightech:advanced', 'hightech:practical', 'hightech:problem', 'youth:advanced', 'youth:practical']),
  period_start  date,
  period_end    date,
  target_group  text,
  participants  integer,
  hours         numeric,
  certificates  text[] not null default '{}',
  summary       text not null,
  curriculum    jsonb not null default '[]',  -- [{session, time, topic, content}]
  photo_urls    text[] not null default '{}',
  output_items  jsonb not null default '[]',  -- [{title, description, url, isFile}]
  is_published  boolean not null default false,
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

drop trigger if exists bootcamp_cohorts_updated_at on public.bootcamp_cohorts;
create trigger bootcamp_cohorts_updated_at before update on public.bootcamp_cohorts
  for each row execute function public.set_updated_at();

alter table public.bootcamp_cohorts enable row level security;

drop policy if exists "bootcamp_cohorts: 공개 항목 조회" on public.bootcamp_cohorts;
create policy "bootcamp_cohorts: 공개 항목 조회" on public.bootcamp_cohorts
  for select to anon, authenticated using (is_published or public.is_admin());

drop policy if exists "bootcamp_cohorts: 관리자 전체 권한" on public.bootcamp_cohorts;
create policy "bootcamp_cohorts: 관리자 전체 권한" on public.bootcamp_cohorts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 이미지 저장소 ─────────────
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media: 관리자 업로드" on storage.objects;
create policy "media: 관리자 업로드" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: 관리자 수정" on storage.objects;
create policy "media: 관리자 수정" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: 관리자 삭제" on storage.objects;
create policy "media: 관리자 삭제" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- ───────────── 관리자 등록 방법 ─────────────
-- 1) Supabase 대시보드 > Authentication > Users > Add user 로 관리자 계정을 만듭니다.
-- 2) 아래 이메일을 바꿔서 실행합니다.
--
-- insert into public.admins (user_id, email)
-- select id, email from auth.users where email = 'admin@example.com'
-- on conflict (user_id) do nothing;
