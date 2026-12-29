-- ============================================================
-- 2026 한국체육대학교 AI 활용 사례 공모전 5차: 시상식 사진, 사례집, 적용 현황, 개인정보 파기
-- contest-knsu-2026.sql, -submit.sql, -review.sql, -result.sql을 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요.
-- 여러 번 실행해도 안전합니다.
--
-- 이 파일을 실행해도 자료는 지워지지 않습니다. 파기는 관리자 화면에서 따로 실행합니다.
-- 사진과 사례집은 비공개 저장소(contest)의 knsu-2026-open/ 아래에 두고, 공개한 파일만 짧게 열리는 주소로 보여 줍니다.
-- ============================================================

create table if not exists public.contest_photos (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  path          text not null unique check (path ~ '^knsu-2026-open/photo/[0-9a-f-]{36}\.jpg$'),
  width         int not null check (width between 1 and 5000),
  height        int not null check (height between 1 and 5000),
  caption       text check (char_length(caption) <= 100),   -- 이름은 적지 않습니다
  sort_order    int not null default 0,
  is_published  boolean not null default false
);

-- 수상작별 적용 현황. 등록이 있으면 발표를 취소할 수 없습니다(restrict).
create table if not exists public.contest_spread (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  winner_id   uuid not null references public.contest_winners (id) on delete restrict,
  place       text not null check (char_length(place) between 1 and 100),
  period      text not null check (char_length(period) between 1 and 50),
  body        text not null check (char_length(body) between 1 and 500),
  status      text not null check (status in ('review', 'trial', 'done'))
);
create index if not exists contest_spread_winner_idx on public.contest_spread (winner_id);

-- 작품 파일을 사례집에 실어도 되는지 수상자에게 확인한 결과
create table if not exists public.contest_casebook_checks (
  winner_id  uuid primary key references public.contest_winners (id) on delete restrict,
  included   boolean not null,   -- true: 동의함, false: 사례집에서 제외
  checked_on date not null default (now() at time zone 'Asia/Seoul')::date
);

create table if not exists public.contest_close (
  contest                text primary key check (contest = 'knsu-2026'),
  casebook_path          text check (casebook_path ~ '^knsu-2026-open/casebook/[0-9a-f-]{36}\.pdf$'),
  casebook_size          bigint,
  casebook_published_at  timestamptz,
  report_submitted_on    date,          -- 결과보고서 최종 제출일
  purged_at              timestamptz,
  purge_counts           jsonb,
  backup_note            text check (char_length(backup_note) <= 200),
  check (casebook_published_at is null or casebook_path is not null)
);
insert into public.contest_close (contest) values ('knsu-2026') on conflict do nothing;

alter table public.contest_photos enable row level security;
alter table public.contest_spread enable row level security;
alter table public.contest_casebook_checks enable row level security;
alter table public.contest_close enable row level security;

drop policy if exists "contest_photos: 공개 사진" on public.contest_photos;
create policy "contest_photos: 공개 사진" on public.contest_photos
  for select to anon, authenticated using (is_published);
drop policy if exists "contest_photos: 관리자" on public.contest_photos;
create policy "contest_photos: 관리자" on public.contest_photos
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "contest_spread: 공개" on public.contest_spread;
create policy "contest_spread: 공개" on public.contest_spread
  for select to anon, authenticated using (true);
drop policy if exists "contest_spread: 관리자" on public.contest_spread;
create policy "contest_spread: 관리자" on public.contest_spread
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "contest_casebook_checks: 관리자" on public.contest_casebook_checks;
create policy "contest_casebook_checks: 관리자" on public.contest_casebook_checks
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "contest_close: 관리자" on public.contest_close;
create policy "contest_close: 관리자" on public.contest_close
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 공개 파일 ─────────────
-- 공개한 사례집. 없으면 null
create or replace function public.contest_casebook()
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object('path', casebook_path, 'size', casebook_size)
  from public.contest_close where casebook_published_at is not null;
$$;

create or replace function public.contest_open_allowed(p_path text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.contest_photos where path = p_path and is_published)
      or exists (select 1 from public.contest_close where casebook_path = p_path and casebook_published_at is not null);
$$;

drop policy if exists "contest: 공개 파일 열기" on storage.objects;
create policy "contest: 공개 파일 열기" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'contest' and storage.operation() in ('storage.object.sign', 'object.sign') and public.contest_open_allowed(name));

drop policy if exists "contest: 관리자 공개 자료 올리기" on storage.objects;
create policy "contest: 관리자 공개 자료 올리기" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'contest' and name like 'knsu-2026-open/%' and public.is_admin());

-- ───────────── 개인정보 파기 ─────────────
-- 파기한 뒤에는 심사 상태와 발표를 바꿀 수 없습니다. (발표를 취소하면 남긴 수상 명단까지 사라지기 때문)
create or replace function public.contest_purged_lock()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if exists (select 1 from public.contest_close where purged_at is not null) then
    raise exception '개인정보를 파기한 뒤에는 바꿀 수 없습니다.';
  end if;
  return new;
end;
$$;
drop trigger if exists contest_review_state_purged on public.contest_review_state;
create trigger contest_review_state_purged before update on public.contest_review_state
  for each row execute function public.contest_purged_lock();

-- 지울 제출 파일 목록. DB 기록과 저장소에 실제로 있는 파일을 합칩니다.
create or replace function public.contest_purge_files()
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception '관리자만 할 수 있습니다.'; end if;
  return coalesce((select jsonb_agg(p) from (
    select path as p from public.contest_files
    union select name from storage.objects where bucket_id = 'contest' and name like 'knsu-2026/%') x), '[]'::jsonb);
end;
$$;

-- 제출 파일을 저장소에서 먼저 지운 뒤 부릅니다. 하나라도 남아 있으면 아무것도 지우지 않습니다.
create or replace function public.contest_purge(p_backup_note text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  c public.contest_close;
  counts jsonb;
begin
  if not public.is_admin() then raise exception '관리자만 할 수 있습니다.'; end if;
  select * into c from public.contest_close where contest = 'knsu-2026' for update;
  if c.purged_at is not null then return 'already'; end if;
  if c.report_submitted_on is null or c.report_submitted_on > (now() at time zone 'Asia/Seoul')::date then return 'no_report'; end if;
  if not exists (select 1 from public.contest_review_state where announced_at is not null) then return 'not_announced'; end if;
  if coalesce(trim(p_backup_note), '') = '' then return 'no_backup_note'; end if;
  if exists (select 1 from storage.objects where bucket_id = 'contest' and name like 'knsu-2026/%') then return 'files_left'; end if;

  counts := jsonb_build_object(
    'entries', (select count(*) from public.contest_entries),
    'topics', (select count(*) from public.contest_topics),
    'submissions', (select count(*) from public.contest_submissions),
    'files', (select count(*) from public.contest_files),
    'judges', (select count(*) from public.contest_judges),
    'scores', (select count(*) from public.contest_scores),
    'surveyed', (select count(*) from public.contest_survey_participants),
    'winners', (select count(*) from public.contest_winners));

  -- 컨설팅 글, 제출 정보, 점수, 등급, 조사 참여 기록은 신청과 함께 지워집니다.
  delete from public.contest_entries where true;
  delete from public.contest_judges where true;
  update public.contest_review_state set note = null where contest = 'knsu-2026';
  update public.contest_winners set name = left(name, 1) || 'OO', department = '' where true;
  update public.contest_close set purged_at = now(), purge_counts = counts, backup_note = trim(p_backup_note) where contest = 'knsu-2026';
  return 'ok';
end;
$$;

revoke all on function public.contest_casebook() from public;
revoke all on function public.contest_open_allowed(text) from public;
revoke all on function public.contest_purged_lock() from public, anon, authenticated;
revoke all on function public.contest_purge_files() from public, anon;
revoke all on function public.contest_purge(text) from public, anon;
grant execute on function public.contest_casebook() to anon, authenticated;
grant execute on function public.contest_open_allowed(text) to anon, authenticated;
grant execute on function public.contest_purge_files() to authenticated;
grant execute on function public.contest_purge(text) to authenticated;
