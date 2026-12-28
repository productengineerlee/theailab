-- ============================================================
-- 2026 한국체육대학교 AI 활용 사례 공모전 (/challenge/knsu-2026)
-- 1차: 참가 신청, 주제 컨설팅(글·멘토 회신), 온라인 멘토링 신청
-- schema.sql을 먼저 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요. 여러 번 실행해도 안전합니다.
--
-- 신청자는 로그인하지 않습니다. 표에는 관리자만 접근하고,
-- 신청자는 아래 함수로만 씁니다. 조회에는 접수번호와 연락처가 모두 필요합니다.
-- ============================================================

create table if not exists public.contest_entries (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  contest           text not null default 'knsu-2026' check (contest = 'knsu-2026'),
  receipt_no        text not null unique,
  track             text not null check (track in ('student', 'staff')),
  name              text not null check (char_length(name) between 1 and 50),
  student_no        text check (char_length(student_no) between 4 and 20),   -- 트랙 A: 학번
  department        text not null check (char_length(department) between 1 and 100), -- 트랙 A: 학과, 트랙 B: 소속
  staff_type        text check (staff_type in ('faculty', 'employee')),       -- 트랙 B: 교원/직원
  phone             text not null check (phone ~ '^[0-9]{9,11}$'),
  photo_consent     boolean not null default false,
  consented_at      timestamptz not null default now(),                       -- 수집·이용, 처리 위탁 동의 시각
  mentoring_status  text not null default 'none' check (mentoring_status in ('none', 'applied', 'selected', 'declined')),
  mentoring_question text check (char_length(mentoring_question) <= 1000),
  admin_memo        text,
  check ((track = 'student' and student_no is not null and staff_type is null)
      or (track = 'staff' and student_no is null and staff_type is not null))
);

-- 한 사람이 한 번만 신청
create unique index if not exists contest_entries_phone_uq on public.contest_entries (contest, phone);
create unique index if not exists contest_entries_student_uq on public.contest_entries (contest, student_no) where student_no is not null;

create table if not exists public.contest_topics (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  entry_id    uuid not null references public.contest_entries (id) on delete cascade,
  title       text not null check (char_length(title) between 1 and 100),
  body        text not null check (char_length(body) between 1 and 2000),
  reply       text check (char_length(reply) <= 3000),
  replied_by  text check (char_length(replied_by) <= 50),
  replied_at  timestamptz
);
create index if not exists contest_topics_entry_idx on public.contest_topics (entry_id, created_at);

drop trigger if exists contest_entries_updated_at on public.contest_entries;
create trigger contest_entries_updated_at before update on public.contest_entries
  for each row execute function public.set_updated_at();

-- ───────────── RLS: 표는 관리자만 ─────────────
alter table public.contest_entries enable row level security;
alter table public.contest_topics enable row level security;

drop policy if exists "contest_entries: 관리자" on public.contest_entries;
create policy "contest_entries: 관리자" on public.contest_entries
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "contest_topics: 관리자" on public.contest_topics;
create policy "contest_topics: 관리자" on public.contest_topics
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 신청자용 함수 ─────────────

-- 접수번호 + 연락처가 모두 맞는 신청의 id (함수 안에서만 사용)
create or replace function public.contest_entry_id(p_receipt text, p_phone text)
returns uuid
language sql stable security definer set search_path = public
as $$
  select id from public.contest_entries
  where receipt_no = upper(trim(p_receipt)) and phone = regexp_replace(p_phone, '[^0-9]', '', 'g');
$$;

-- 참가 신청 → 접수번호. 이미 신청한 연락처·학번이면 unique_violation(23505)
create or replace function public.contest_apply(
  p_track text, p_name text, p_student_no text, p_department text,
  p_staff_type text, p_phone text, p_photo_consent boolean
) returns text
language plpgsql security definer set search_path = public
as $$
declare
  h text := upper(replace(gen_random_uuid()::text, '-', ''));
  r text;
begin
  r := (case when p_track = 'student' then 'A' else 'B' end) || '-' || substr(h, 1, 4) || '-' || substr(h, 5, 4);
  insert into public.contest_entries (receipt_no, track, name, student_no, department, staff_type, phone, photo_consent)
  values (r, p_track, trim(p_name), nullif(trim(p_student_no), ''), trim(p_department), nullif(p_staff_type, ''),
          regexp_replace(p_phone, '[^0-9]', '', 'g'), coalesce(p_photo_consent, false));
  return r;
end;
$$;

-- 내 신청 조회 (맞는 신청이 없으면 null)
create or replace function public.contest_lookup(p_receipt text, p_phone text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'receiptNo', e.receipt_no, 'track', e.track, 'name', e.name, 'studentNo', e.student_no,
    'department', e.department, 'staffType', e.staff_type, 'createdAt', e.created_at,
    'mentoringStatus', e.mentoring_status,
    'topics', coalesce((
      select jsonb_agg(jsonb_build_object('id', t.id, 'createdAt', t.created_at, 'title', t.title, 'body', t.body,
        'reply', t.reply, 'repliedBy', t.replied_by, 'repliedAt', t.replied_at) order by t.created_at desc)
      from public.contest_topics t where t.entry_id = e.id), '[]'::jsonb))
  from public.contest_entries e
  where e.id = public.contest_entry_id(p_receipt, p_phone);
$$;

-- 주제 컨설팅 글 올리기 (한 사람 5개까지)
create or replace function public.contest_add_topic(p_receipt text, p_phone text, p_title text, p_body text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.contest_entry_id(p_receipt, p_phone);
begin
  if e is null then return 'not_found'; end if;
  perform 1 from public.contest_entries where id = e for update;
  if (select count(*) from public.contest_topics where entry_id = e) >= 5 then return 'limit'; end if;
  insert into public.contest_topics (entry_id, title, body) values (e, trim(p_title), trim(p_body));
  return 'ok';
end;
$$;

-- 온라인 멘토링 신청
create or replace function public.contest_request_mentoring(p_receipt text, p_phone text, p_question text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.contest_entry_id(p_receipt, p_phone);
begin
  if e is null then return 'not_found'; end if;
  update public.contest_entries set mentoring_status = 'applied', mentoring_question = trim(p_question)
  where id = e and mentoring_status = 'none';
  if not found then return 'already'; end if;
  return 'ok';
end;
$$;

revoke all on function public.contest_entry_id(text, text) from public, anon, authenticated;
revoke all on function public.contest_apply(text, text, text, text, text, text, boolean) from public;
revoke all on function public.contest_lookup(text, text) from public;
revoke all on function public.contest_add_topic(text, text, text, text) from public;
revoke all on function public.contest_request_mentoring(text, text, text) from public;
grant execute on function public.contest_apply(text, text, text, text, text, text, boolean) to anon, authenticated;
grant execute on function public.contest_lookup(text, text) to anon, authenticated;
grant execute on function public.contest_add_topic(text, text, text, text) to anon, authenticated;
grant execute on function public.contest_request_mentoring(text, text, text) to anon, authenticated;
