-- ============================================================
-- 한국체육대학교 이노 에듀-포텐 3차: 심사
-- contest-edu-poten.sql, contest-edu-poten-submit.sql을 실행한 DB에서 SQL Editor에 붙여 넣고 실행하세요.
-- 여러 번 실행해도 안전합니다.
--
-- 심사위원은 로그인하지 않고 개인별 접속 코드로 아래 함수만 씁니다. 표에는 관리자만 접근합니다.
-- 심사위원에게는 참가자의 이름·팀 이름·학과·학번·연락처와 원래 파일 이름을 보내지 않습니다.
-- 시험용 심사위원(is_trial)은 시험 신청만, 실제 심사위원은 실제 신청만 봅니다. 확정도 따로 합니다.
-- ============================================================

create table if not exists public.poten_judges (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  is_trial      boolean not null default false,
  track         text not null check (track in ('learning', 'creative', 'vision')),
  name          text not null check (char_length(name) between 1 and 50),
  affiliation   text check (char_length(affiliation) <= 100),
  is_external   boolean not null default false,
  code          text not null unique check (char_length(code) >= 14),
  pledged_at    timestamptz,   -- 비밀유지·이해관계 서약 시각
  submitted_at  timestamptz    -- 채점 최종 제출 시각 (이후 잠김)
);

create table if not exists public.poten_scores (
  judge_id    uuid not null references public.poten_judges (id) on delete cascade,
  entry_id    uuid not null references public.poten_submissions (entry_id) on delete cascade,
  updated_at  timestamptz not null default now(),
  -- 트랙별 심사 기준(src/content/site.ts의 criteria) 순서대로 다섯 항목, 항목당 20점. 비운 항목은 null
  scores      int[] check (cardinality(scores) = 5 and 0 <= all (scores) and 20 >= all (scores)),
  recused     boolean not null default false,   -- 이해관계로 심사 제외
  comment     text check (char_length(comment) <= 1000),
  primary key (judge_id, entry_id),
  check (recused or scores is not null)
);

-- 사전 점검과 시상 등급. 줄이 없으면 점검 전입니다.
create table if not exists public.poten_reviews (
  entry_id      uuid primary key references public.poten_submissions (entry_id) on delete cascade,
  check_status  text not null default 'pending' check (check_status in ('pending', 'ok', 'fix', 'excluded')),
  check_note    text check (char_length(check_note) <= 500),
  award         text check (award in ('대상', '최우수상', '우수상', '장려상')),
  check (award is null or check_status = 'ok')
);

create table if not exists public.poten_review_state (
  is_trial      boolean primary key,
  note          text check (char_length(note) <= 3000),   -- 심의 의견
  finalized_at  timestamptz
);
insert into public.poten_review_state (is_trial) values (false), (true) on conflict do nothing;

-- 심사위원이 내려받기를 누른 파일만 1분 동안 열립니다.
create table if not exists public.poten_file_grants (
  path        text primary key references public.poten_files (path) on delete cascade,
  expires_at  timestamptz not null
);

alter table public.poten_judges enable row level security;
alter table public.poten_scores enable row level security;
alter table public.poten_reviews enable row level security;
alter table public.poten_review_state enable row level security;
alter table public.poten_file_grants enable row level security;

drop policy if exists "poten_judges: 관리자" on public.poten_judges;
create policy "poten_judges: 관리자" on public.poten_judges
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "poten_scores: 관리자 조회" on public.poten_scores;
create policy "poten_scores: 관리자 조회" on public.poten_scores
  for select to authenticated using (public.is_admin());
drop policy if exists "poten_reviews: 관리자" on public.poten_reviews;
create policy "poten_reviews: 관리자" on public.poten_reviews
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "poten_review_state: 관리자" on public.poten_review_state;
create policy "poten_review_state: 관리자" on public.poten_review_state
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "poten_file_grants: 관리자" on public.poten_file_grants;
create policy "poten_file_grants: 관리자" on public.poten_file_grants
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ───────────── 확정하면 점수·등급·심사위원을 바꿀 수 없음 ─────────────
create or replace function public.poten_finalized(p_trial boolean)
returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.poten_review_state where is_trial = p_trial and finalized_at is not null); $$;

create or replace function public.poten_review_lock()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  v_trial boolean;
begin
  if tg_table_name = 'poten_judges' then
    v_trial := new.is_trial;
  else
    select is_trial into v_trial from public.poten_entries where id = new.entry_id;
  end if;
  if public.poten_finalized(v_trial) then raise exception '심사가 확정되어 바꿀 수 없습니다.'; end if;
  return new;
end;
$$;
drop trigger if exists poten_judges_lock on public.poten_judges;
create trigger poten_judges_lock before insert or update on public.poten_judges
  for each row execute function public.poten_review_lock();
drop trigger if exists poten_scores_lock on public.poten_scores;
create trigger poten_scores_lock before insert or update on public.poten_scores
  for each row execute function public.poten_review_lock();
drop trigger if exists poten_reviews_lock on public.poten_reviews;
create trigger poten_reviews_lock before insert or update on public.poten_reviews
  for each row execute function public.poten_review_lock();

-- 작품을 다시 제출하면 점검 전으로 돌리고, 이전 작품에 준 점수를 지웁니다.
create or replace function public.poten_resubmitted()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  update public.poten_reviews set check_status = 'pending', award = null where entry_id = new.entry_id;
  delete from public.poten_scores where entry_id = new.entry_id;
  return new;
end;
$$;
drop trigger if exists poten_submissions_resubmitted on public.poten_submissions;
create trigger poten_submissions_resubmitted after update on public.poten_submissions
  for each row execute function public.poten_resubmitted();

-- ───────────── 신청자용: 보완 요청 ─────────────
-- 관리자가 '보완 필요'로 표시했으면 안내 내용, 아니면 null
create or replace function public.poten_fix_note(p_receipt text, p_phone text)
returns text
language sql stable security definer set search_path = public
as $$
  select coalesce(r.check_note, '') from public.poten_reviews r
  join public.poten_entries e on e.id = r.entry_id
  where e.id = public.poten_entry_id(p_receipt, p_phone) and r.check_status = 'fix' and not public.poten_finalized(e.is_trial);
$$;

-- ───────────── 심사위원용 함수 ─────────────
create or replace function public.poten_judge_id(p_code text)
returns uuid
language sql stable security definer set search_path = public
as $$ select id from public.poten_judges where code = upper(trim(p_code)); $$;

-- 채점할 수 있는 작품인가: 서약했고, 맡은 트랙이고, 사전 점검을 통과함
create or replace function public.poten_judge_can(p_judge uuid, p_entry uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.poten_judges j
    join public.poten_entries e on e.track = j.track and e.is_trial = j.is_trial
    join public.poten_reviews r on r.entry_id = e.id and r.check_status = 'ok'
    where j.id = p_judge and j.pledged_at is not null and e.id = p_entry);
$$;

create or replace function public.poten_judge_home(p_code text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'name', j.name, 'track', j.track, 'isTrial', j.is_trial, 'pledged', j.pledged_at is not null, 'submittedAt', j.submitted_at,
    'finalized', public.poten_finalized(j.is_trial),
    'works', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', e.id, 'receiptNo', e.receipt_no, 'title', s.title, 'summary', s.summary, 'resultUrl', s.result_url,
        'files', coalesce((
          select jsonb_agg(jsonb_build_object('id', f.id, 'kind', f.kind, 'ext', substring(f.path from '[^.]+$'), 'size', f.size) order by f.created_at)
          from public.poten_files f where f.entry_id = e.id and f.attached), '[]'::jsonb),
        'score', case when c.judge_id is null then null else jsonb_build_object(
          'scores', to_jsonb(c.scores), 'recused', c.recused, 'comment', c.comment) end
      ) order by e.receipt_no)
      from public.poten_entries e
      join public.poten_submissions s on s.entry_id = e.id
      left join public.poten_scores c on c.entry_id = e.id and c.judge_id = j.id
      where e.track = j.track and public.poten_judge_can(j.id, e.id)), '[]'::jsonb))
  from public.poten_judges j where j.id = public.poten_judge_id(p_code);
$$;

create or replace function public.poten_judge_pledge(p_code text)
returns text
language plpgsql security definer set search_path = public
as $$
begin
  update public.poten_judges set pledged_at = now() where id = public.poten_judge_id(p_code) and pledged_at is null;
  return case when public.poten_judge_id(p_code) is null then 'not_found' else 'ok' end;
end;
$$;

-- 한 작품 채점 저장 (일부만 채워도 임시 저장됩니다)
create or replace function public.poten_judge_save(p_code text, p_entry uuid, p_scores int[], p_recused boolean, p_comment text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  j public.poten_judges;
begin
  -- 최종 제출과 동시에 저장되지 않게 잠급니다.
  select * into j from public.poten_judges where id = public.poten_judge_id(p_code) for update;
  if j.id is null then return 'not_found'; end if;
  if j.submitted_at is not null or public.poten_finalized(j.is_trial) then return 'locked'; end if;
  if not public.poten_judge_can(j.id, p_entry) then return 'not_found'; end if;
  insert into public.poten_scores (judge_id, entry_id, scores, recused, comment)
  values (j.id, p_entry, case when p_recused then null else p_scores end, coalesce(p_recused, false), nullif(trim(p_comment), ''))
  on conflict (judge_id, entry_id) do update set updated_at = now(), scores = excluded.scores, recused = excluded.recused, comment = excluded.comment;
  return 'ok';
end;
$$;

-- 채점 최종 제출. 맡은 작품을 모두 채점(또는 심사 제외)해야 합니다.
create or replace function public.poten_judge_submit(p_code text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  j public.poten_judges;
begin
  select * into j from public.poten_judges where id = public.poten_judge_id(p_code) for update;
  if j.id is null then return 'not_found'; end if;
  if j.submitted_at is not null or public.poten_finalized(j.is_trial) then return 'locked'; end if;
  if not exists (select 1 from public.poten_reviews r where public.poten_judge_can(j.id, r.entry_id)) then return 'incomplete'; end if;
  if exists (
    select 1 from public.poten_reviews r
    left join public.poten_scores c on c.entry_id = r.entry_id and c.judge_id = j.id
    where public.poten_judge_can(j.id, r.entry_id)
      and (c.judge_id is null or (not c.recused and array_position(c.scores, null) is not null))
  ) then return 'incomplete'; end if;
  update public.poten_judges set submitted_at = now() where id = j.id;
  return 'ok';
end;
$$;

-- 파일 열기: 1분짜리 허가를 만들고 저장소 경로를 돌려줍니다. (볼 수 없는 파일이면 null)
create or replace function public.poten_judge_file(p_code text, p_file uuid)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v jsonb; p text;
begin
  select jsonb_build_object('path', f.path, 'receiptNo', e.receipt_no), f.path into v, p
  from public.poten_files f join public.poten_entries e on e.id = f.entry_id
  where f.id = p_file and f.attached and public.poten_judge_can(public.poten_judge_id(p_code), f.entry_id);
  if v is null then return null; end if;
  insert into public.poten_file_grants (path, expires_at) values (p, now() + interval '1 minute')
  on conflict (path) do update set expires_at = excluded.expires_at;
  return v;
end;
$$;

create or replace function public.poten_download_allowed(p_path text)
returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.poten_file_grants where path = p_path and expires_at > now()); $$;

revoke all on function public.poten_finalized(boolean) from public, anon, authenticated;
revoke all on function public.poten_judge_id(text) from public, anon, authenticated;
revoke all on function public.poten_judge_can(uuid, uuid) from public, anon, authenticated;
revoke all on function public.poten_review_lock() from public, anon, authenticated;
revoke all on function public.poten_resubmitted() from public, anon, authenticated;
revoke all on function public.poten_fix_note(text, text) from public;
revoke all on function public.poten_judge_home(text) from public;
revoke all on function public.poten_judge_pledge(text) from public;
revoke all on function public.poten_judge_save(text, uuid, int[], boolean, text) from public;
revoke all on function public.poten_judge_submit(text) from public;
revoke all on function public.poten_judge_file(text, uuid) from public;
revoke all on function public.poten_download_allowed(text) from public;
grant execute on function public.poten_fix_note(text, text) to anon, authenticated;
grant execute on function public.poten_judge_home(text) to anon, authenticated;
grant execute on function public.poten_judge_pledge(text) to anon, authenticated;
grant execute on function public.poten_judge_save(text, uuid, int[], boolean, text) to anon, authenticated;
grant execute on function public.poten_judge_submit(text) to anon, authenticated;
grant execute on function public.poten_judge_file(text, uuid) to anon, authenticated;
grant execute on function public.poten_download_allowed(text) to anon, authenticated;

-- 짧게 열리는 주소를 만들 때만 허용합니다. 목록 조회로는 허가받은 파일도 보이지 않습니다.
drop policy if exists "contest: 에듀-포텐 심사위원 내려받기" on storage.objects;
create policy "contest: 에듀-포텐 심사위원 내려받기" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'contest' and storage.operation() in ('storage.object.sign', 'object.sign') and public.poten_download_allowed(name));
