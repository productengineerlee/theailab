-- ============================================================
-- 한국체육대학교 이노 에듀-포텐 6차: 우수 사례집 공개, 개인정보 파기
-- 앞의 에듀-포텐 SQL 다섯 개를 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요.
-- 여러 번 실행해도 안전합니다.
--
-- 이 파일을 실행해도 자료는 지워지지 않습니다. 파기는 관리자 화면에서 따로 실행합니다.
-- 사례집은 비공개 저장소(contest)의 edu-poten-open/ 아래에 두고, 공개한 파일만 짧게 열리는 주소로 보여 줍니다.
-- 시험 운영(is_trial)의 사례집은 공개해도 사이트에 나오지 않고, 시험 파기는 시험 자료만 지웁니다.
-- ============================================================

create table if not exists public.poten_close (
  is_trial               boolean primary key,
  casebook_path          text check (casebook_path ~ '^edu-poten-open/casebook/[0-9a-f-]{36}\.pdf$'),
  casebook_size          bigint,
  casebook_published_at  timestamptz,
  report_submitted_on    date,          -- 결과보고서 최종 제출일
  purged_at              timestamptz,
  purge_counts           jsonb,
  backup_note            text check (char_length(backup_note) <= 200),
  check (casebook_published_at is null or casebook_path is not null)
);
insert into public.poten_close (is_trial) values (false), (true) on conflict do nothing;

-- 작품 파일을 사례집에 실어도 되는지 수상자에게 확인한 결과 (true: 동의함, false: 사례집에서 제외, null: 확인 전)
-- 발표를 취소하면 수상 명단과 함께 사라지므로, 다시 발표하면 다시 확인합니다.
alter table public.poten_winners add column if not exists casebook_ok boolean;

alter table public.poten_close enable row level security;
drop policy if exists "poten_close: 관리자" on public.poten_close;
create policy "poten_close: 관리자" on public.poten_close
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 사례집 ─────────────
-- 누구나: 공개한 사례집. 없으면 null
create or replace function public.poten_casebook()
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object('path', casebook_path, 'size', casebook_size)
  from public.poten_close where not is_trial and casebook_published_at is not null;
$$;

create or replace function public.poten_open_allowed(p_path text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.poten_close where not is_trial and casebook_path = p_path and casebook_published_at is not null);
$$;

drop policy if exists "contest: 에듀-포텐 공개 파일 열기" on storage.objects;
create policy "contest: 에듀-포텐 공개 파일 열기" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'contest' and storage.operation() in ('storage.object.sign', 'object.sign') and public.poten_open_allowed(name));

drop policy if exists "contest: 에듀-포텐 관리자 사례집 올리기" on storage.objects;
create policy "contest: 에듀-포텐 관리자 사례집 올리기" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'contest' and name like 'edu-poten-open/%' and public.is_admin());

-- ───────────── 잠금 ─────────────
-- 파기한 뒤에는 심사 상태와 발표를 바꿀 수 없습니다. (발표를 취소하면 남긴 수상 명단까지 사라지기 때문)
-- 사례집을 공개한 동안에는 발표를 바꿀 수 없습니다.
create or replace function public.poten_close_lock()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  c public.poten_close;
begin
  select * into c from public.poten_close where is_trial = new.is_trial;
  if c.purged_at is not null then
    raise exception '개인정보를 파기한 뒤에는 바꿀 수 없습니다.';
  end if;
  if c.casebook_published_at is not null and new.announced_at is distinct from old.announced_at then
    raise exception '사례집을 공개하고 있습니다. 사례집 공개를 먼저 취소해 주세요.';
  end if;
  return new;
end;
$$;
drop trigger if exists poten_review_state_close on public.poten_review_state;
create trigger poten_review_state_close before update on public.poten_review_state
  for each row execute function public.poten_close_lock();

-- ───────────── 개인정보 파기 ─────────────
-- 지울 제출 파일 목록. DB 기록과 저장소에 실제로 있는 파일을 합칩니다.
-- 시험 파기는 시험 신청의 파일만, 실제 파기는 남아 있는 시험 자료까지 모두 고릅니다.
create or replace function public.poten_purge_files(p_trial boolean)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception '관리자만 할 수 있습니다.'; end if;
  if p_trial is null then raise exception '시험 여부가 없습니다.'; end if;
  return coalesce((select jsonb_agg(p) from (
    select f.path as p from public.poten_files f join public.poten_entries e on e.id = f.entry_id
    where e.is_trial or not p_trial
    union
    select o.name from storage.objects o
    where o.bucket_id = 'contest' and o.name like 'edu-poten/%'
      and (not p_trial or split_part(o.name, '/', 2) in (select id::text from public.poten_entries where is_trial))) x), '[]'::jsonb);
end;
$$;

-- 제출 파일을 저장소에서 먼저 지운 뒤 부릅니다. 하나라도 남아 있으면 아무것도 지우지 않습니다.
create or replace function public.poten_purge(p_trial boolean, p_backup_note text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  c public.poten_close;
  counts jsonb;
begin
  if not public.is_admin() then raise exception '관리자만 할 수 있습니다.'; end if;
  select * into c from public.poten_close where is_trial = p_trial for update;
  if not found then raise exception '시험 여부가 없습니다.'; end if;
  if c.purged_at is not null then return 'already'; end if;
  if c.report_submitted_on is null or c.report_submitted_on > (now() at time zone 'Asia/Seoul')::date then return 'no_report'; end if;
  if not exists (select 1 from public.poten_review_state where is_trial = p_trial and announced_at is not null) then return 'not_announced'; end if;
  if coalesce(trim(p_backup_note), '') = '' then return 'no_backup_note'; end if;
  if exists (
    select 1 from storage.objects o where o.bucket_id = 'contest' and o.name like 'edu-poten/%'
      and (not p_trial or split_part(o.name, '/', 2) in (select id::text from public.poten_entries where is_trial))
  ) then return 'files_left'; end if;

  select jsonb_build_object(
    'entries', count(*),
    'members', (select count(*) from public.poten_members m join public.poten_entries e on e.id = m.entry_id where e.is_trial or not p_trial),
    'topics', (select count(*) from public.poten_topics t join public.poten_entries e on e.id = t.entry_id where e.is_trial or not p_trial),
    'submissions', (select count(*) from public.poten_submissions s join public.poten_entries e on e.id = s.entry_id where e.is_trial or not p_trial),
    'files', (select count(*) from public.poten_files f join public.poten_entries e on e.id = f.entry_id where e.is_trial or not p_trial),
    'judges', (select count(*) from public.poten_judges where is_trial or not p_trial),
    'scores', (select count(*) from public.poten_scores s join public.poten_judges j on j.id = s.judge_id where j.is_trial or not p_trial),
    'surveyed', (select count(*) from public.poten_survey_participants p join public.poten_entries e on e.id = p.entry_id where e.is_trial or not p_trial),
    'winners', (select count(*) from public.poten_winners where is_trial = p_trial))
  into counts from public.poten_entries where is_trial or not p_trial;

  -- 수상 명단은 신청과의 연결을 먼저 끊어 남기고, 팀 이름과 학과는 지우고 이름은 가립니다.
  update public.poten_winners w set entry_id = null, team_name = null, members = (
    select jsonb_agg(jsonb_build_object('department', '', 'name', left(m.v ->> 'name', 1) || 'OO') order by m.ord)
    from jsonb_array_elements(w.members) with ordinality as m(v, ord))
  where w.is_trial = p_trial;

  -- 참가자, 컨설팅 글, 제출 정보, 점수, 등급, 조사 참여 기록은 신청과 함께 지워집니다.
  delete from public.poten_entries where is_trial or not p_trial;
  delete from public.poten_judges where is_trial or not p_trial;
  update public.poten_review_state set note = null where is_trial = p_trial;
  update public.poten_close set purged_at = now(), purge_counts = counts, backup_note = trim(p_backup_note) where is_trial = p_trial;
  return 'ok';
end;
$$;

revoke all on function public.poten_casebook() from public;
revoke all on function public.poten_open_allowed(text) from public;
revoke all on function public.poten_close_lock() from public, anon, authenticated;
revoke all on function public.poten_purge_files(boolean) from public, anon;
revoke all on function public.poten_purge(boolean, text) from public, anon;
grant execute on function public.poten_casebook() to anon, authenticated;
grant execute on function public.poten_open_allowed(text) to anon, authenticated;
grant execute on function public.poten_purge_files(boolean) to authenticated;
grant execute on function public.poten_purge(boolean, text) to authenticated;
