-- ============================================================
-- 2026 한국체육대학교 AI 활용 사례 공모전 4차: 만족도 조사, 결과 발표
-- contest-knsu-2026.sql, -submit.sql, -review.sql을 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요.
-- 여러 번 실행해도 안전합니다.
--
-- 만족도 조사의 답변은 신청자와 연결하지 않습니다. 참여 여부(마일리지용)와 답변을 서로 다른 표에 두고,
-- 답변에는 시각도 남기지 않습니다.
-- ============================================================

create table if not exists public.contest_survey_participants (
  entry_id      uuid primary key references public.contest_entries (id) on delete cascade,
  responded_on  date not null default (now() at time zone 'Asia/Seoul')::date
);

create table if not exists public.contest_survey_answers (
  id       uuid primary key default gen_random_uuid(),
  answers  jsonb not null check (jsonb_typeof(answers) = 'object' and char_length(answers::text) <= 12000)
);

-- 발표한 수상 명단. 신청 자료를 파기한 뒤에도 남도록 발표할 때 따로 복사해 둡니다.
create table if not exists public.contest_winners (
  id          uuid primary key default gen_random_uuid(),
  track       text not null check (track in ('student', 'staff')),
  award       text not null check (award in ('대상', '최우수상', '우수상', '장려상')),
  sort_order  int not null,
  department  text not null,
  name        text not null,
  title       text not null,
  topic       text not null,
  summary     text not null
);

alter table public.contest_review_state add column if not exists announced_at timestamptz;
-- 발표한 상태에서는 심사 확정을 취소할 수 없습니다.
alter table public.contest_review_state drop constraint if exists contest_review_state_announced;
alter table public.contest_review_state add constraint contest_review_state_announced
  check (announced_at is null or finalized_at is not null);

alter table public.contest_survey_participants enable row level security;
alter table public.contest_survey_answers enable row level security;
alter table public.contest_winners enable row level security;

drop policy if exists "contest_survey_participants: 관리자" on public.contest_survey_participants;
create policy "contest_survey_participants: 관리자" on public.contest_survey_participants
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "contest_survey_answers: 관리자" on public.contest_survey_answers;
create policy "contest_survey_answers: 관리자" on public.contest_survey_answers
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- 명단은 발표할 때만 채워지므로 누구나 읽을 수 있습니다.
drop policy if exists "contest_winners: 공개" on public.contest_winners;
create policy "contest_winners: 공개" on public.contest_winners
  for select to anon, authenticated using (true);
drop policy if exists "contest_winners: 관리자" on public.contest_winners;
create policy "contest_winners: 관리자" on public.contest_winners
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 신청자용 함수 ─────────────
create or replace function public.contest_survey_submit(p_receipt text, p_phone text, p_answers jsonb)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.contest_entry_id(p_receipt, p_phone);
begin
  if e is null then return 'not_found'; end if;
  insert into public.contest_survey_participants (entry_id) values (e) on conflict do nothing;
  if not found then return 'already'; end if;
  insert into public.contest_survey_answers (answers) values (p_answers);
  return 'ok';
end;
$$;

-- 내 설문 참여 여부와 결과. 결과(award)는 발표한 뒤에만 채웁니다.
-- award: 본상 등급, '참가상'(작품을 냈고 본상이 아닌 경우), 심사에서 제외됐거나 작품을 내지 않았으면 null
create or replace function public.contest_my_result(p_receipt text, p_phone text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'surveyed', exists (select 1 from public.contest_survey_participants p where p.entry_id = e.id),
    'announced', a.announced,
    'award', case when a.announced and s.entry_id is not null and r.check_status = 'ok' then coalesce(r.award, '참가상') end)
  from public.contest_entries e
  cross join (select exists (select 1 from public.contest_review_state where announced_at is not null) as announced) a
  left join public.contest_submissions s on s.entry_id = e.id
  left join public.contest_reviews r on r.entry_id = e.id
  where e.id = public.contest_entry_id(p_receipt, p_phone);
$$;

-- ───────────── 관리자용: 발표 / 발표 취소 ─────────────
create or replace function public.contest_announce(p_on boolean)
returns text
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception '관리자만 할 수 있습니다.'; end if;
  perform 1 from public.contest_review_state where finalized_at is not null for update;
  if not found then return 'not_finalized'; end if;
  delete from public.contest_winners where true;
  if p_on then
    insert into public.contest_winners (track, award, sort_order, department, name, title, topic, summary)
    select e.track, r.award, array_position(array['대상', '최우수상', '우수상', '장려상'], r.award),
           e.department, e.name, s.title, s.topic, s.summary
    from public.contest_reviews r
    join public.contest_entries e on e.id = r.entry_id
    join public.contest_submissions s on s.entry_id = r.entry_id
    where r.award is not null and r.check_status = 'ok';
  end if;
  update public.contest_review_state set announced_at = case when p_on then now() end where contest = 'knsu-2026';
  return 'ok';
end;
$$;

revoke all on function public.contest_survey_submit(text, text, jsonb) from public;
revoke all on function public.contest_my_result(text, text) from public;
revoke all on function public.contest_announce(boolean) from public, anon;
grant execute on function public.contest_survey_submit(text, text, jsonb) to anon, authenticated;
grant execute on function public.contest_my_result(text, text) to anon, authenticated;
grant execute on function public.contest_announce(boolean) to authenticated;
