-- ============================================================
-- 한국체육대학교 이노 에듀-포텐 (/challenge/edu-poten)
-- 1차: 참가 신청(개인·팀), 주제 컨설팅(글·회신), 전문가 멘토링 신청
-- schema.sql을 먼저 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요. 여러 번 실행해도 안전합니다.
--
-- AI 활용 사례 공모전(contest_*)과는 표와 함수를 함께 쓰지 않습니다.
-- 신청자는 로그인하지 않습니다. 표에는 관리자만 접근하고, 신청자는 아래 함수로만 씁니다.
-- 조회에는 접수번호와 대표자 연락처가 모두 필요합니다.
-- ============================================================

create table if not exists public.poten_entries (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  is_trial           boolean not null default false,                            -- 시험 운영 때 넣은 신청
  receipt_no         text not null unique,
  track              text not null check (track in ('learning', 'creative', 'vision')),
  team_name          text check (char_length(team_name) between 1 and 50),      -- 개인 참가는 비움
  phone              text not null check (phone ~ '^[0-9]{9,11}$'),             -- 대표자 연락처만 받습니다
  photo_consent      boolean not null default false,
  consented_at       timestamptz not null default now(),                        -- 수집·이용, 처리 위탁(팀은 팀원 동의 확인 포함) 동의 시각
  mentoring_status   text not null default 'none' check (mentoring_status in ('none', 'applied', 'selected', 'declined')),
  mentoring_question text check (char_length(mentoring_question) <= 1000)
);

-- 참가자. position 0이 대표자(개인 참가는 본인)
create table if not exists public.poten_members (
  entry_id    uuid not null references public.poten_entries (id) on delete cascade,
  position    int not null check (position between 0 and 5),
  track       text not null,
  is_trial    boolean not null default false,
  name        text not null check (char_length(name) between 1 and 50),
  student_no  text not null check (student_no ~ '^[0-9A-Z]{4,20}$'),
  department  text not null check (char_length(department) between 1 and 100),
  primary key (entry_id, position)
);

-- 한 트랙에는 한 번만 참가합니다. 시험 신청이 남아 있어도 실제 신청을 막지 않습니다.
create unique index if not exists poten_members_student_uq on public.poten_members (track, student_no, is_trial);

create table if not exists public.poten_topics (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  entry_id    uuid not null references public.poten_entries (id) on delete cascade,
  title       text not null check (char_length(title) between 1 and 100),
  body        text not null check (char_length(body) between 1 and 2000),
  reply       text check (char_length(reply) <= 3000),
  replied_by  text check (char_length(replied_by) <= 50),
  replied_at  timestamptz
);
create index if not exists poten_topics_entry_idx on public.poten_topics (entry_id, created_at);

drop trigger if exists poten_entries_updated_at on public.poten_entries;
create trigger poten_entries_updated_at before update on public.poten_entries
  for each row execute function public.set_updated_at();

-- ───────────── RLS: 표는 관리자만 ─────────────
alter table public.poten_entries enable row level security;
alter table public.poten_members enable row level security;
alter table public.poten_topics enable row level security;

drop policy if exists "poten_entries: 관리자" on public.poten_entries;
create policy "poten_entries: 관리자" on public.poten_entries
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "poten_members: 관리자" on public.poten_members;
create policy "poten_members: 관리자" on public.poten_members
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "poten_topics: 관리자" on public.poten_topics;
create policy "poten_topics: 관리자" on public.poten_topics
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 신청자용 함수 ─────────────

-- 접수번호 + 연락처가 모두 맞는 신청의 id (함수 안에서만 사용)
create or replace function public.poten_entry_id(p_receipt text, p_phone text)
returns uuid
language sql stable security definer set search_path = public
as $$
  select id from public.poten_entries
  where receipt_no = upper(trim(p_receipt)) and phone = regexp_replace(p_phone, '[^0-9]', '', 'g');
$$;

-- 참가 신청 → 접수번호. p_members는 [{name, studentNo, department}]이고 첫 사람이 대표자입니다.
-- 이미 그 트랙에 신청한 학번이 있으면 unique_violation(23505)
create or replace function public.poten_apply(
  p_track text, p_team_name text, p_phone text, p_members jsonb, p_photo_consent boolean, p_trial boolean
) returns text
language plpgsql security definer set search_path = public
as $$
declare
  h text := upper(replace(gen_random_uuid()::text, '-', ''));
  n int := case when jsonb_typeof(p_members) = 'array' then jsonb_array_length(p_members) else 0 end;
  e uuid;
  r text;
begin
  -- 학습 노하우는 개인, 창의 프로젝트는 3~6명, 캠페인은 개인 또는 2~6명
  if not coalesce(case p_track
    when 'learning' then n = 1
    when 'creative' then n between 3 and 6
    when 'vision' then n between 1 and 6
  end, false) then
    raise exception '참가 인원이 맞지 않습니다' using errcode = '22023';
  end if;
  if n > 1 and coalesce(trim(p_team_name), '') = '' then
    raise exception '팀 이름이 없습니다' using errcode = '22023';
  end if;

  r := (case p_track when 'learning' then 'L' when 'creative' then 'C' else 'V' end) || '-' || substr(h, 1, 4) || '-' || substr(h, 5, 4);
  insert into public.poten_entries (is_trial, receipt_no, track, team_name, phone, photo_consent)
  values (coalesce(p_trial, false), r, p_track, case when n > 1 then trim(p_team_name) end,
          regexp_replace(p_phone, '[^0-9]', '', 'g'), coalesce(p_photo_consent, false))
  returning id into e;

  insert into public.poten_members (entry_id, position, track, is_trial, name, student_no, department)
  select e, m.ord - 1, p_track, coalesce(p_trial, false), trim(m.v ->> 'name'),
         upper(regexp_replace(m.v ->> 'studentNo', '[^0-9A-Za-z]', '', 'g')), trim(m.v ->> 'department')
  from jsonb_array_elements(p_members) with ordinality as m(v, ord);
  return r;
end;
$$;

-- 내 신청 조회 (맞는 신청이 없으면 null)
create or replace function public.poten_lookup(p_receipt text, p_phone text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'receiptNo', e.receipt_no, 'track', e.track, 'teamName', e.team_name, 'isTrial', e.is_trial,
    'createdAt', e.created_at, 'mentoringStatus', e.mentoring_status,
    'members', (
      select jsonb_agg(jsonb_build_object('name', m.name, 'studentNo', m.student_no, 'department', m.department) order by m.position)
      from public.poten_members m where m.entry_id = e.id),
    'topics', coalesce((
      select jsonb_agg(jsonb_build_object('id', t.id, 'createdAt', t.created_at, 'title', t.title, 'body', t.body,
        'reply', t.reply, 'repliedBy', t.replied_by, 'repliedAt', t.replied_at) order by t.created_at desc)
      from public.poten_topics t where t.entry_id = e.id), '[]'::jsonb))
  from public.poten_entries e
  where e.id = public.poten_entry_id(p_receipt, p_phone);
$$;

-- 주제 컨설팅 글 올리기 (신청 하나에 5개까지)
create or replace function public.poten_add_topic(p_receipt text, p_phone text, p_title text, p_body text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.poten_entry_id(p_receipt, p_phone);
begin
  if e is null then return 'not_found'; end if;
  perform 1 from public.poten_entries where id = e for update;
  if (select count(*) from public.poten_topics where entry_id = e) >= 5 then return 'limit'; end if;
  insert into public.poten_topics (entry_id, title, body) values (e, trim(p_title), trim(p_body));
  return 'ok';
end;
$$;

-- 전문가 멘토링 신청
create or replace function public.poten_request_mentoring(p_receipt text, p_phone text, p_question text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.poten_entry_id(p_receipt, p_phone);
begin
  if e is null then return 'not_found'; end if;
  update public.poten_entries set mentoring_status = 'applied', mentoring_question = trim(p_question)
  where id = e and mentoring_status = 'none';
  if not found then return 'already'; end if;
  return 'ok';
end;
$$;

revoke all on function public.poten_entry_id(text, text) from public, anon, authenticated;
revoke all on function public.poten_apply(text, text, text, jsonb, boolean, boolean) from public;
revoke all on function public.poten_lookup(text, text) from public;
revoke all on function public.poten_add_topic(text, text, text, text) from public;
revoke all on function public.poten_request_mentoring(text, text, text) from public;
grant execute on function public.poten_apply(text, text, text, jsonb, boolean, boolean) to anon, authenticated;
grant execute on function public.poten_lookup(text, text) to anon, authenticated;
grant execute on function public.poten_add_topic(text, text, text, text) to anon, authenticated;
grant execute on function public.poten_request_mentoring(text, text, text) to anon, authenticated;
