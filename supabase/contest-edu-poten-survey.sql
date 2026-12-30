-- ============================================================
-- 한국체육대학교 이노 에듀-포텐 5차: 만족도 조사
-- 앞의 에듀-포텐 SQL 네 개를 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요.
-- 여러 번 실행해도 안전합니다.
--
-- 조사는 두 가지입니다. contest: 공모전(참가자가 한 사람씩), event: 에듀-포텐 데이(참석자 누구나, 참여 코드 필요)
-- 답변은 참가자와 연결하지 않습니다. 참여 여부와 답변을 서로 다른 표에 두고, 어느 쪽에도 시각을 남기지 않습니다.
-- ============================================================

create table if not exists public.poten_survey_participants (
  entry_id  uuid not null references public.poten_entries (id) on delete cascade,
  position  int not null,   -- poten_members의 차례 (0: 대표자)
  primary key (entry_id, position)
);

create table if not exists public.poten_survey_answers (
  id        uuid primary key default gen_random_uuid(),
  is_trial  boolean not null,
  kind      text not null check (kind in ('contest', 'event')),
  answers   jsonb not null check (jsonb_typeof(answers) = 'object' and char_length(answers::text) <= 12000)
);

-- 에듀-포텐 데이 조사의 참여 코드. 행사장에서 안내하는 주소에 들어갑니다.
create table if not exists public.poten_survey_code (
  only_one  boolean primary key default true check (only_one),
  code      text not null default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))
);
insert into public.poten_survey_code default values on conflict do nothing;

alter table public.poten_survey_participants enable row level security;
alter table public.poten_survey_answers enable row level security;
alter table public.poten_survey_code enable row level security;

drop policy if exists "poten_survey_participants: 관리자" on public.poten_survey_participants;
create policy "poten_survey_participants: 관리자" on public.poten_survey_participants
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "poten_survey_answers: 관리자" on public.poten_survey_answers;
create policy "poten_survey_answers: 관리자" on public.poten_survey_answers
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "poten_survey_code: 관리자" on public.poten_survey_code;
create policy "poten_survey_code: 관리자" on public.poten_survey_code
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 공모전 조사: 팀은 팀원마다 한 번씩 참여합니다.
create or replace function public.poten_survey_submit(p_receipt text, p_phone text, p_position int, p_answers jsonb)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  e uuid := public.poten_entry_id(p_receipt, p_phone);
begin
  if not exists (select 1 from public.poten_members m where m.entry_id = e and m.position = p_position) then return 'not_found'; end if;
  insert into public.poten_survey_participants (entry_id, position) values (e, p_position) on conflict do nothing;
  if not found then return 'already'; end if;
  insert into public.poten_survey_answers (is_trial, kind, answers)
  select is_trial, 'contest', p_answers from public.poten_entries where id = e;
  return 'ok';
end;
$$;

-- 이미 참여한 사람의 차례 목록
create or replace function public.poten_survey_done(p_receipt text, p_phone text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select coalesce(jsonb_agg(p.position order by p.position), '[]'::jsonb)
  from public.poten_survey_participants p where p.entry_id = public.poten_entry_id(p_receipt, p_phone);
$$;

-- 에듀-포텐 데이 조사: 이름을 묻지 않으므로 중복은 막지 못합니다. 대신 참여 코드를 확인하고 건수를 제한합니다.
create or replace function public.poten_event_survey_submit(p_code text, p_trial boolean, p_answers jsonb)
returns text
language plpgsql security definer set search_path = public
as $$
begin
  if not exists (select 1 from public.poten_survey_code where code = upper(trim(p_code))) then return 'bad_code'; end if;
  if (select count(*) from public.poten_survey_answers where kind = 'event' and is_trial = p_trial) >= 1000 then return 'limit'; end if;
  insert into public.poten_survey_answers (is_trial, kind, answers) values (p_trial, 'event', p_answers);
  return 'ok';
end;
$$;

revoke all on function public.poten_survey_submit(text, text, int, jsonb) from public;
revoke all on function public.poten_survey_done(text, text) from public;
revoke all on function public.poten_event_survey_submit(text, boolean, jsonb) from public;
grant execute on function public.poten_survey_submit(text, text, int, jsonb) to anon, authenticated;
grant execute on function public.poten_survey_done(text, text) to anon, authenticated;
grant execute on function public.poten_event_survey_submit(text, boolean, jsonb) to anon, authenticated;
